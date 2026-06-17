'use client';

import { FormEvent, useState } from "react";

type LeadPayload = {
  name: string;
  phone: string;
  amount: string;
  purpose: string;
  visitTime: string;
};

type MessageState = {
  text: string;
  isError: boolean;
};

const phonePattern = /^1[3-9]\d{9}$/;

export default function LeadForm() {
  const [payload, setPayload] = useState<LeadPayload>({
    name: "",
    phone: "",
    amount: "10 万以内",
    purpose: "经营周转",
    visitTime: "",
  });
  const [message, setMessage] = useState<MessageState | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (field: keyof LeadPayload, value: string) => {
    setPayload((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!phonePattern.test(payload.phone.trim())) {
      setMessage({ text: "请填写有效的 11 位手机号码，便于顾问与您确认方案。", isError: true });
      return;
    }

    setIsSubmitting(true);
    setMessage(null);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, phone: payload.phone.trim(), name: payload.name.trim() }),
      });
      const result = (await response.json().catch(() => null)) as { message?: string } | null;

      if (!response.ok) {
        throw new Error(result?.message || "提交失败，请稍后再试。");
      }

      setMessage({
        text: result?.message || "已收到需求。顾问会结合您填写的信息进行初步匹配，并在工作时间内联系。",
        isError: false,
      });
    } catch (error) {
      setMessage({
        text: error instanceof Error ? error.message : "提交失败，请稍后再试。",
        isError: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <aside className="lead-form" id="apply" aria-label="方案测算表单">
      <div className="form-head">
        <h2>提交需求</h2>
        <p>留下基础信息，顾问将在工作时间内联系并提供初步方案。</p>
      </div>
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="visitTime">期望到店时间</label>
          <input id="visitTime" name="visitTime" type="datetime-local" value={payload.visitTime} onChange={(event) => updateField("visitTime", event.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="name">称呼</label>
          <input id="name" name="name" placeholder="请输入您的称呼" value={payload.name} onChange={(event) => updateField("name", event.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="phone">手机号码</label>
          <input id="phone" name="phone" inputMode="tel" placeholder="用于接收方案沟通" value={payload.phone} onChange={(event) => updateField("phone", event.target.value)} />
        </div>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="amount">期望额度</label>
            <select id="amount" name="amount" value={payload.amount} onChange={(event) => updateField("amount", event.target.value)}>
              <option>10 万以内</option>
              <option>10-30 万</option>
              <option>30-100 万</option>
              <option>100 万以上</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="purpose">资金用途</label>
            <select id="purpose" name="purpose" value={payload.purpose} onChange={(event) => updateField("purpose", event.target.value)}>
              <option>经营周转</option>
              <option>装修消费</option>
              <option>购车备用</option>
              <option>其他合规用途</option>
            </select>
          </div>
        </div>
        <button className="submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "提交中..." : "获取初步方案"}
        </button>
        {message ? (
          <p className={"form-message" + (message.isError ? " is-error" : "")} role="status">
            {message.text}
          </p>
        ) : null}
        <p className="privacy">企银管家仅提供咨询与匹配服务，最终额度、利率、期限及审批结果以金融机构审核为准。</p>
      </form>
    </aside>
  );
}
