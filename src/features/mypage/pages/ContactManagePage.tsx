// 담당: C | 피그마: 15
// TODO: A의 GuardianVerifyForm이 완성되면 ContactForm의 인증 부분 교체
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Modal, Toggle } from "@/shared/ui";
import {
  checkContactCode,
  getContacts,
  saveContacts,
  sendContactCode,
  type Contact,
} from "../api";

const button = {
  padding: "var(--space-3)",
  border: "1px solid #4b5563",
  borderRadius: "var(--radius-md)",
  background: "none",
  color: "var(--color-text)",
  cursor: "pointer",
} as const;
const primary = {
  ...button,
  border: "none",
  background: "var(--color-primary)",
  color: "#111827",
  fontWeight: 700,
} as const;
const input = {
  boxSizing: "border-box",
  width: "100%",
  padding: "var(--space-3)",
  background: "var(--color-surface)",
  border: "none",
  borderRadius: 8,
  color: "var(--color-text)",
} as const;
const page = {
  minHeight: "100dvh",
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-3)",
} as const;

function Header({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <header
      style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}
    >
      <button
        type="button"
        aria-label="뒤로가기"
        onClick={onBack}
        style={{ ...button, border: "none", fontSize: 28 }}
      >
        &lsaquo;
      </button>
      <h1 style={{ fontSize: 18 }}>{title}</h1>
    </header>
  );
}

interface FormProps {
  contact?: Contact; // 없으면 새 연락처
  onBack: () => void;
  onSubmit: (contact: Contact) => void;
  onDelete?: () => void;
}

function ContactForm({ contact, onBack, onSubmit, onDelete }: FormProps) {
  const [name, setName] = useState(contact?.name ?? "");
  const [phone, setPhone] = useState(contact?.phone ?? "");
  const [sms, setSms] = useState(contact?.sms ?? true);
  const [code, setCode] = useState("");
  const [left, setLeft] = useState(0); // 인증번호 남은 시간(초)
  const [verifiedPhone, setVerifiedPhone] = useState(contact?.phone ?? "");
  const [message, setMessage] = useState("");

  const verified = phone !== "" && phone === verifiedPhone;

  useEffect(() => {
    if (left <= 0) return;
    const timer = window.setTimeout(() => setLeft(left - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [left]);

  const send = async () => {
    try {
      await sendContactCode(phone);
      setLeft(180);
      setCode("");
      setMessage("인증번호를 보냈어요");
    } catch {
      setMessage("인증번호를 보내지 못했어요");
    }
  };

  const check = async () => {
    try {
      const result = await checkContactCode(phone, code);
      if (!result.verified) return setMessage("인증번호가 맞지 않아요");
      setVerifiedPhone(phone);
      setLeft(0);
      setMessage("인증됐어요");
    } catch {
      setMessage("인증번호를 확인하지 못했어요");
    }
  };

  return (
    <main className="page" style={page}>
      <Header
        title={contact ? "비상 연락처 수정" : "비상 연락처 추가"}
        onBack={onBack}
      />

      <label>
        <small>이름(실명)</small>
        <input
          style={input}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <label>
        <small>보호자 전화번호</small>
        <input
          style={input}
          value={phone}
          inputMode="numeric"
          maxLength={11}
          onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
        />
      </label>
      {!verified && (
        <button
          type="button"
          style={button}
          onClick={send}
          disabled={!/^01\d{8,9}$/.test(phone)}
        >
          {left > 0 ? "재전송" : "인증번호 전송"}
        </button>
      )}

      {!verified && left > 0 && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-2)",
          }}
        >
          <input
            style={input}
            aria-label="인증번호 6자리"
            placeholder="인증번호 6자리"
            value={code}
            inputMode="numeric"
            maxLength={6}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
          />
          <span style={{ color: "var(--color-primary)" }}>
            {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
          </span>
          <button
            type="button"
            style={button}
            onClick={check}
            disabled={code.length !== 6}
          >
            확인
          </button>
        </div>
      )}
      <p role="status" style={{ margin: 0, fontSize: 13 }}>
        {message}
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span>위치 URL 포함 긴급 SMS 전송</span>
        <Toggle checked={sms} onChange={setSms} label="긴급 SMS 전송" />
      </div>

      <button
        type="button"
        style={{
          ...primary,
          marginTop: "auto",
          opacity: name.trim() && verified ? 1 : 0.5,
        }}
        disabled={!name.trim() || !verified}
        onClick={() =>
          onSubmit({
            id: contact?.id ?? String(Date.now()),
            name: name.trim(),
            phone,
            sms,
          })
        }
      >
        {contact ? "수정 완료" : "보호자 인증 완료"}
      </button>
      {onDelete && (
        <button
          type="button"
          style={{
            ...button,
            borderColor: "var(--color-danger)",
            color: "var(--color-danger)",
          }}
          onClick={onDelete}
        >
          삭제하기
        </button>
      )}
    </main>
  );
}

export function ContactManagePage() {
  const navigate = useNavigate();
  const [contacts, setContacts] = useState<Contact[]>();
  const [editing, setEditing] = useState<string | "new" | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    getContacts()
      .then(setContacts)
      .catch(() => setMessage("연락처를 불러오지 못했어요"));
  }, []);

  // 저장에 성공했을 때만 화면을 바꿈
  const persist = async (next: Contact[]) => {
    try {
      await saveContacts(next);
      setContacts(next);
      setEditing(null);
      setMessage("저장했어요");
    } catch {
      setMessage("저장하지 못했어요. 다시 시도해 주세요");
    }
  };

  // from 연락처를 to 연락처 자리로 옮김
  const reorder = (from: string, to: string) => {
    setContacts((list) => {
      if (!list) return list;
      const fromIndex = list.findIndex((c) => c.id === from);
      const toIndex = list.findIndex((c) => c.id === to);
      if (fromIndex < 0 || toIndex < 0 || fromIndex === toIndex) return list;
      const next = [...list];
      next.splice(toIndex, 0, ...next.splice(fromIndex, 1));
      return next;
    });
    if (from !== to) setMessage("저장을 눌러야 순서가 반영돼요");
  };

  // 마우스와 터치 모두에서 끌 수 있게 pointer 이벤트 사용
  const startDrag = (id: string) => {
    const onMove = (e: PointerEvent) => {
      const row = document
        .elementFromPoint(e.clientX, e.clientY)
        ?.closest<HTMLElement>("[data-contact]");
      if (row?.dataset.contact) reorder(id, row.dataset.contact);
    };
    const stop = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", stop);
    window.addEventListener("pointercancel", stop);
  };

  // 키보드 사용자는 손잡이에서 위·아래 방향키로 이동
  const moveByKey = (index: number, key: string) => {
    const target =
      contacts?.[
        index + (key === "ArrowUp" ? -1 : key === "ArrowDown" ? 1 : 0)
      ];
    if (contacts && target) reorder(contacts[index].id, target.id);
  };

  if (editing && contacts) {
    const target = contacts.find((c) => c.id === editing);
    return (
      <>
        <ContactForm
          contact={target}
          onBack={() => setEditing(null)}
          onSubmit={(saved) =>
            persist(
              target
                ? contacts.map((c) => (c.id === saved.id ? saved : c))
                : [...contacts, saved],
            )
          }
          onDelete={target ? () => setDeleting(true) : undefined}
        />
        <Modal
          open={deleting}
          label="연락처 삭제 확인"
          onClose={() => setDeleting(false)}
        >
          <strong style={{ color: "var(--color-danger)" }}>
            해당 연락처를 삭제하시겠습니까?
          </strong>
          <small>
            {contacts.length === 1
              ? "마지막 연락처는 삭제할 수 없어요."
              : "삭제된 연락처는 복구가 불가능합니다."}
          </small>
          <button
            type="button"
            style={{
              ...primary,
              background: "var(--color-danger)",
              color: "#fff",
            }}
            disabled={contacts.length === 1}
            onClick={() => {
              setDeleting(false);
              persist(contacts.filter((c) => c.id !== editing));
            }}
          >
            확인
          </button>
          <button
            type="button"
            style={{ ...button, background: "var(--color-bg)" }}
            onClick={() => setDeleting(false)}
          >
            취소
          </button>
        </Modal>
      </>
    );
  }

  return (
    <main className="page" style={page}>
      <Header title="비상 연락처 관리" onBack={() => navigate(-1)} />

      {contacts?.map((c, i) => (
        <div
          key={c.id}
          data-contact={c.id}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-2)",
            padding: "var(--space-3)",
            background: "var(--color-surface)",
            borderRadius: "var(--radius-md)",
          }}
        >
          <button
            type="button"
            aria-label="순서 변경"
            onPointerDown={(e) => {
              e.preventDefault();
              startDrag(c.id);
            }}
            onKeyDown={(e) => moveByKey(i, e.key)}
            style={{
              ...button,
              border: "none",
              padding: "var(--space-2)",
              fontSize: 20,
              color: "var(--color-text-sub)",
              cursor: "grab",
              touchAction: "none",
            }}
          >
            &#10303;
          </button>
          <strong style={{ color: "var(--color-primary)" }}>{i + 1}</strong>
          <button
            type="button"
            style={{ ...button, flex: 1, border: "none", textAlign: "left" }}
            onClick={() => setEditing(c.id)}
          >
            {c.name} {c.phone}
            <small style={{ display: "block", color: "var(--color-text-sub)" }}>
              {c.sms ? "위치 URL 포함 긴급 SMS 전송" : "긴급 SMS 꺼짐"} &rsaquo;
            </small>
          </button>
        </div>
      ))}

      {contacts && (
        <button
          type="button"
          style={{ ...button, borderStyle: "dashed" }}
          onClick={() => setEditing("new")}
        >
          + 연락처 추가
        </button>
      )}

      <p role="status" style={{ marginTop: "auto", textAlign: "center" }}>
        {message}
      </p>
      <button
        type="button"
        style={primary}
        disabled={!contacts}
        onClick={() => contacts && persist(contacts)}
      >
        저장
      </button>
    </main>
  );
}
