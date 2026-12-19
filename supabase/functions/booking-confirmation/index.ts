import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { Resend } from "npm:resend@4.1.2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const timeLabelMap: Record<string, string> = {
  "07:00": "7:00 AM",
  "08:00": "8:00 AM",
  "09:00": "9:00 AM",
  "10:00": "10:00 AM",
  "11:00": "11:00 AM",
  "12:00": "12:00 PM",
  "13:00": "1:00 PM",
  "14:00": "2:00 PM",
  "15:00": "3:00 PM",
  "16:00": "4:00 PM",
  "17:00": "5:00 PM",
  "18:00": "6:00 PM",
};

function formatDate(dateStr: string): string {
  const [y, m, d] = dateStr.split("-");
  const date = new Date(Number(y), Number(m) - 1, Number(d));
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function buildCustomerEmailHtml(params: {
  confirmNumber: string;
  serviceName: string;
  serviceDescription: string;
  price: string;
  formattedDate: string;
  timeLabel: string;
  address: string;
  city: string;
  zip: string;
  propertySize: string;
  jobDescription: string;
  accessNotes: string;
  bookingUrl: string;
}): string {
  const sizeDisplay = params.propertySize ? params.propertySize.replace(/-/g, " ") : "";
  let extraSections = "";

  if (params.jobDescription) {
    extraSections += `
      <tr><td style="padding:16px 0;border-top:1px solid #2a2a2a">
        <p style="margin:0 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:2px;color:#888;font-family:Georgia,serif;">Job Description</p>
        <p style="margin:0;font-size:14px;color:#ccc;line-height:1.6;">${params.jobDescription}</p>
      </td></tr>`;
  }

  if (params.accessNotes) {
    extraSections += `
      <tr><td style="padding:16px 0;border-top:1px solid #2a2a2a">
        <p style="margin:0 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:2px;color:#888;font-family:Georgia,serif;">Access Notes</p>
        <p style="margin:0;font-size:14px;color:#ccc;line-height:1.6;">${params.accessNotes}</p>
      </td></tr>`;
  }

  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#0d0d0d;font-family:Arial,Helvetica,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#0d0d0d;padding:40px 0;">
<tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" style="background:#1a1a1a;border:1px solid #2a2a2a;">
  <tr><td style="padding:40px 40px 30px;text-align:center;">
    <h1 style="margin:0;font-family:Georgia,serif;font-size:24px;color:#c9a84c;font-weight:400;">Grass Crown Landscaping</h1>
    <p style="margin:16px 0 0;font-size:13px;color:#777;letter-spacing:2px;text-transform:uppercase;">Booking Confirmed</p>
  </td></tr>
  <tr><td style="padding:0 40px;">
    <table width="100%" cellpadding="0" cellspacing="0" style="border:2px solid #c9a84c;padding:24px;margin-bottom:24px;">
      <tr><td align="center">
        <p style="margin:0;font-size:12px;color:#888;letter-spacing:2px;text-transform:uppercase;">Confirmation Number</p>
        <p style="margin:6px 0 0;font-size:16px;color:#c9a84c;font-family:Georgia,serif;font-weight:bold;">${params.confirmNumber}</p>
      </td></tr>
    </table>
  </td></tr>
  <tr><td style="padding:0 40px 30px;">
    <h2 style="margin:0 0 20px;font-family:Georgia,serif;font-size:18px;color:#e0e0e0;">Appointment Summary</h2>
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr><td style="padding:16px 0;border-bottom:1px solid #2a2a2a;">
        <p style="margin:0 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:2px;color:#888;font-family:Georgia,serif;">Service</p>
        <p style="margin:0;font-size:15px;color:#e0e0e0;font-weight:bold;">${params.serviceName}</p>
        <p style="margin:4px 0 0;font-size:13px;color:#999;">${params.serviceDescription}</p>
        <p style="margin:8px 0 0;font-size:14px;color:#c9a84c;font-family:Georgia,serif;">${params.price}</p>
      </td></tr>
      <tr><td style="padding:16px 0;border-bottom:1px solid #2a2a2a;">
        <p style="margin:0 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:2px;color:#888;font-family:Georgia,serif;">Date & Time</p>
        <p style="margin:0;font-size:15px;color:#e0e0e0;">${params.formattedDate}</p>
        <p style="margin:4px 0 0;font-size:13px;color:#999;">Scheduled arrival: ${params.timeLabel}</p>
      </td></tr>
      <tr><td style="padding:16px 0;border-bottom:1px solid #2a2a2a;">
        <p style="margin:0 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:2px;color:#888;font-family:Georgia,serif;">Property</p>
        <p style="margin:0;font-size:15px;color:#e0e0e0;">${params.address}</p>
        <p style="margin:4px 0 0;font-size:13px;color:#999;">${params.city}${params.zip ? ", NY " + params.zip : ""}</p>
        ${sizeDisplay ? `<p style="margin:4px 0 0;font-size:13px;color:#999;">Property size: ${sizeDisplay}</p>` : ""}
      </td></tr>
      ${extraSections}
    </table>
  </td></tr>
  <tr><td style="padding:20px 40px;background:#141414;border-top:1px solid #2a2a2a;">
    <p style="margin:0;font-size:13px;color:#888;line-height:1.6;">
      <strong style="color:#ccc;">What's next?</strong><br>
      Our crew will arrive at the scheduled time. No need to be home — just ensure we have access. Reply to this email or call us if you need to reschedule.
    </p>
    <p style="margin:16px 0 0;font-size:12px;color:#666;">
      <a href="${params.bookingUrl}" style="color:#c9a84c;text-decoration:none;">View Your Booking</a>
    </p>
  </td></tr>
</table>
<p style="margin-top:20px;font-size:11px;color:#555;">Grass Crown Landscaping LLC &mdash; Cicero, NY</p>
</td></tr>
</table>
</body>
</html>`;
}

function buildBusinessEmailHtml(params: {
  confirmNumber: string;
  serviceName: string;
  serviceDescription: string;
  price: string;
  formattedDate: string;
  timeLabel: string;
  customerEmail: string;
  address: string;
  city: string;
  zip: string;
  propertySize: string;
  jobDescription: string;
  accessNotes: string;
}): string {
  const sizeDisplay = params.propertySize ? params.propertySize.replace(/-/g, " ") : "";
  let extraSections = "";

  if (params.jobDescription) {
    extraSections += `
      <tr><td style="padding:16px 0;border-top:1px solid #2a2a2a">
        <p style="margin:0 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:2px;color:#888;font-family:Georgia,serif;">Job Description</p>
        <p style="margin:0;font-size:14px;color:#ccc;line-height:1.6;">${params.jobDescription}</p>
      </td></tr>`;
  }

  if (params.accessNotes) {
    extraSections += `
      <tr><td style="padding:16px 0;border-top:1px solid #2a2a2a">
        <p style="margin:0 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:2px;color:#888;font-family:Georgia,serif;">Access Notes</p>
        <p style="margin:0;font-size:14px;color:#ccc;line-height:1.6;">${params.accessNotes}</p>
      </td></tr>`;
  }

  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="margin:0;padding:0;background:#0d0d0d;font-family:Arial,Helvetica,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#0d0d0d;padding:40px 0;">
<tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" style="background:#1a1a1a;border:1px solid #c9a84c;border-top:3px solid #c9a84c;">
  <tr><td style="padding:40px 40px 30px;">
    <h1 style="margin:0;font-family:Georgia,serif;font-size:22px;color:#c9a84c;font-weight:400;">New Booking Alert</h1>
    <p style="margin:12px 0 0;font-size:13px;color:#888;">A new customer has booked a service.</p>
  </td></tr>
  <tr><td style="padding:0 40px;">
    <table width="100%" cellpadding="0" cellspacing="0" style="border:2px solid #c9a84c;padding:24px;margin-bottom:8px;">
      <tr><td align="center">
        <p style="margin:0;font-size:12px;color:#888;letter-spacing:2px;text-transform:uppercase;">Confirmation</p>
        <p style="margin:6px 0 0;font-size:16px;color:#c9a84c;font-family:Georgia,serif;font-weight:bold;">${params.confirmNumber}</p>
      </td></tr>
    </table>
  </td></tr>
  <tr><td style="padding:20px 40px 10px;">
    <h2 style="margin:0 0 20px;font-family:Georgia,serif;font-size:18px;color:#e0e0e0;">Booking Details</h2>
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr><td style="padding:16px 0;border-bottom:1px solid #2a2a2a;">
        <p style="margin:0 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:2px;color:#888;font-family:Georgia,serif;">Customer</p>
        <p style="margin:0;font-size:15px;color:#e0e0e0;">${params.customerEmail}</p>
      </td></tr>
      <tr><td style="padding:16px 0;border-bottom:1px solid #2a2a2a;">
        <p style="margin:0 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:2px;color:#888;font-family:Georgia,serif;">Service</p>
        <p style="margin:0;font-size:15px;color:#e0e0e0;font-weight:bold;">${params.serviceName}</p>
        <p style="margin:8px 0 0;font-size:14px;color:#c9a84c;font-family:Georgia,serif;">${params.price}</p>
      </td></tr>
      <tr><td style="padding:16px 0;border-bottom:1px solid #2a2a2a;">
        <p style="margin:0 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:2px;color:#888;font-family:Georgia,serif;">Date & Time</p>
        <p style="margin:0;font-size:15px;color:#e0e0e0;">${params.formattedDate}</p>
        <p style="margin:4px 0 0;font-size:13px;color:#999;">${params.timeLabel}</p>
      </td></tr>
      <tr><td style="padding:16px 0;border-bottom:1px solid #2a2a2a;">
        <p style="margin:0 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:2px;color:#888;font-family:Georgia,serif;">Property Address</p>
        <p style="margin:0;font-size:15px;color:#e0e0e0;">${params.address}</p>
        <p style="margin:4px 0 0;font-size:13px;color:#999;">${params.city}${params.zip ? ", NY " + params.zip : ""}</p>
        ${sizeDisplay ? `<p style="margin:4px 0 0;font-size:13px;color:#999;">Size: ${sizeDisplay}</p>` : ""}
      </td></tr>
      ${extraSections}
    </table>
  </td></tr>
  <tr><td style="padding:20px 40px;background:#141414;border-top:1px solid #2a2a2a;">
    <p style="margin:0;font-size:12px;color:#666;">Grass Crown Landscaping LLC &mdash; Cicero, NY</p>
  </td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}

serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const body = await req.json();
    const { service, date, time, details } = body;

    // Validate required fields
    const missing: string[] = [];
    if (!service?.id) missing.push("service");
    if (!date) missing.push("date");
    if (!time) missing.push("time");
    if (!details?.email) missing.push("email");
    if (!details?.address) missing.push("address");
    if (!details?.city) missing.push("city");

    if (missing.length > 0) {
      return new Response(
        JSON.stringify({ success: false, error: `Missing fields: ${missing.join(", ")}` }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const supabaseAdmin = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    // Check for double-booking: is this date+time already taken?
    const { data: existingBookings, error: checkError } = await supabaseAdmin
      .from("bookings")
      .select("id, confirmation_number")
      .eq("booking_date", date)
      .eq("booking_time", time)
      .eq("status", "confirmed")
      .maybeSingle();

    if (checkError) {
      console.error("Double-booking check error:", checkError);
      return new Response(
        JSON.stringify({ success: false, error: "Unable to verify slot availability. Please try again." }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    if (existingBookings) {
      return new Response(
        JSON.stringify({
          success: false,
          error: `This time slot (${timeLabelMap[time] || time} on ${formatDate(date)}) has already been booked. Please choose a different date or time.`,
          slotUnavailable: true,
        }),
        { status: 409, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const confirmNumber = `GCL-${date.replace(/-/g, "")}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    const formattedDate = formatDate(date);
    const timeLabel = timeLabelMap[time] || time;
    const price = typeof service.price === "number" ? `$${service.price}+` : "Custom Quote";

    // Insert booking into Supabase
    const { error: dbError } = await supabaseAdmin.from("bookings").insert({
      confirmation_number: confirmNumber,
      service_id: service.id,
      service_name: service.name,
      service_description: service.description || "",
      service_price: service.price,
      booking_date: date,
      booking_time: time,
      customer_email: details.email,
      address: details.address,
      city: details.city,
      zip: details.zip || "",
      property_size: details.propertySize || "",
      job_description: details.jobDescription || "",
      access_notes: details.accessNotes || "",
      status: "confirmed",
    });

    if (dbError) {
      console.error("DB insert error:", dbError);

      // If it's a unique constraint violation (race condition), treat as double-booking
      if (dbError.code === "23505") {
        return new Response(
          JSON.stringify({
            success: false,
            error: `This time slot has already been booked. Please choose a different date or time.`,
            slotUnavailable: true,
          }),
          { status: 409, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      return new Response(
        JSON.stringify({ success: false, error: "Failed to save booking. Please try again." }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // Send emails via Resend
    const resendApiKey = Deno.env.get("RESEND_API_KEY") ?? "";
    const fromDomain = Deno.env.get("RESEND_FROM_DOMAIN") ?? "";

    if (!resendApiKey || !fromDomain) {
      console.error("Missing Resend config — emails not sent");
      return new Response(
        JSON.stringify({
          success: true,
          confirmationNumber: confirmNumber,
          customerEmailSent: false,
          businessEmailSent: false,
          warning: "Email configuration is incomplete. Booking saved but emails were not sent.",
        }),
        { headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const resend = new Resend(resendApiKey);
    const businessEmail = "grasscrownlandscaping@zohomail.com";
    const fromAddress = `noreply@${fromDomain}`;
    const bookingUrl = "https://grasscrownlandscaping.com/booking/confirmation";

    const [customerResult, bizResult] = await Promise.all([
      resend.emails.send({
        from: `Grass Crown Landscaping <${fromAddress}>`,
        to: details.email,
        subject: `Booking Confirmed — ${service.name} on ${formattedDate}`,
        html: buildCustomerEmailHtml({
          confirmNumber,
          serviceName: service.name,
          serviceDescription: service.description || "",
          price,
          formattedDate,
          timeLabel,
          address: details.address,
          city: details.city,
          zip: details.zip || "",
          propertySize: details.propertySize || "",
          jobDescription: details.jobDescription || "",
          accessNotes: details.accessNotes || "",
          bookingUrl,
        }),
      }),
      resend.emails.send({
        from: `Grass Crown Landscaping <${fromAddress}>`,
        to: businessEmail,
        subject: `New Booking: ${service.name} — ${formattedDate}`,
        html: buildBusinessEmailHtml({
          confirmNumber,
          serviceName: service.name,
          serviceDescription: service.description || "",
          price,
          formattedDate,
          timeLabel,
          customerEmail: details.email,
          address: details.address,
          city: details.city,
          zip: details.zip || "",
          propertySize: details.propertySize || "",
          jobDescription: details.jobDescription || "",
          accessNotes: details.accessNotes || "",
        }),
      }),
    ]);

    if (customerResult.error) console.error("Customer email error:", customerResult.error);
    if (bizResult.error) console.error("Business email error:", bizResult.error);

    return new Response(
      JSON.stringify({
        success: true,
        confirmationNumber: confirmNumber,
        customerEmailSent: !customerResult.error,
        businessEmailSent: !bizResult.error,
      }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "An unexpected error occurred";
    console.error("Edge function error:", message);
    return new Response(
      JSON.stringify({ success: false, error: message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
