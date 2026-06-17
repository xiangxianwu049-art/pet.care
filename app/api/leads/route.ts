import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

type LeadPayload = {
  name?: unknown;
  phone?: unknown;
  amount?: unknown;
  purpose?: unknown;
  visitTime?: unknown;
};

const phonePattern = /^1[3-9]\d{9}$/;

const readString = (value: unknown) => (typeof value === "string" ? value.trim() : "");

const escapeHtml = (value: string) =>
  value.replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char] || char);

export async function POST(request: NextRequest) {
  let payload: LeadPayload;

  try {
    payload = (await request.json()) as LeadPayload;
  } catch {
    return NextResponse.json({ message: "请求格式不正确。" }, { status: 400 });
  }

  const name = readString(payload.name) || "未填写";
  const phone = readString(payload.phone);
  const amount = readString(payload.amount);
  const purpose = readString(payload.purpose);
  const visitTime = readString(payload.visitTime);

  if (!phonePattern.test(phone)) {
    return NextResponse.json({ message: "请填写有效的 11 位手机号码。" }, { status: 400 });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, LEAD_MAIL_FROM, LEAD_MAIL_TO } = process.env;

  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !LEAD_MAIL_FROM || !LEAD_MAIL_TO) {
    return NextResponse.json({ message: "邮件服务尚未配置，请稍后再试。" }, { status: 500 });
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: SMTP_SECURE === "true",
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const safeName = escapeHtml(name);
  const safePhone = escapeHtml(phone);
  const safeAmount = escapeHtml(amount || "未选择");
  const safePurpose = escapeHtml(purpose || "未选择");
  const safeVisitTime = escapeHtml(visitTime || "未填写");

  try {
    await transporter.sendMail({
      from: LEAD_MAIL_FROM,
      to: LEAD_MAIL_TO,
      subject: "企银管家新线索提交",
      text: [
        "企银管家官网收到新的方案测算需求：",
        "",
        "称呼：" + name,
        "手机号码：" + phone,
        "期望额度：" + (amount || "未选择"),
        "资金用途：" + (purpose || "未选择"),
        "期望到店时间：" + (visitTime || "未填写"),
      ].join("\n"),
      html:
        "<h2>企银管家官网收到新的方案测算需求</h2>" +
        "<p><strong>称呼：</strong>" + safeName + "</p>" +
        "<p><strong>手机号码：</strong>" + safePhone + "</p>" +
        "<p><strong>期望额度：</strong>" + safeAmount + "</p>" +
        "<p><strong>资金用途：</strong>" + safePurpose + "</p>" +
        "<p><strong>期望到店时间：</strong>" + safeVisitTime + "</p>",
    });
  } catch (error) {
    console.error("Failed to send lead email", error);
    return NextResponse.json({ message: "提交失败，请稍后再试。" }, { status: 500 });
  }

  return NextResponse.json({ message: "已收到需求。顾问会结合您填写的信息进行初步匹配，并在工作时间内联系。" });
}
