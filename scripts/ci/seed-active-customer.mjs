// CI helper: creates a customer with an ACTIVE subscription so the page sweep can see
// the subscriber dashboard. Prints "email" on stdout. Needs BASE_URL, ADMIN_EMAIL,
// ADMIN_PASSWORD, CUSTOMER_PASSWORD.
const { BASE_URL: B = "http://localhost:3000", ADMIN_EMAIL, ADMIN_PASSWORD, CUSTOMER_PASSWORD } = process.env;
const run = Date.now().toString().slice(-7);
const email = `ci-customer-${run}@example.invalid`;

async function call(path, { method = "GET", body, cookie } = {}) {
  const res = await fetch(B + path, {
    method,
    headers: { "Content-Type": "application/json", ...(cookie ? { Cookie: cookie } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => null);
  if (!res.ok) throw new Error(`${method} ${path} -> ${res.status} ${JSON.stringify(json)}`);
  return { json, cookie: res.headers.get("set-cookie")?.split(";")[0] };
}

const reg = await call("/api/auth/register", { method: "POST", body: { email, password: CUSTOMER_PASSWORD, fullName: "CI Customer" } });
const lead = await call("/api/subscriptions/lead", {
  method: "POST",
  cookie: reg.cookie,
  body: {
    planId: "standard",
    customer: { fullName: "CI Customer", phone: "9" + run + "12", email },
    deliveryAddress: { flatNo: "1", buildingName: "CI", streetAddress: "CI Street", area: "CI Area", pincode: "560001" },
    dietaryPreferences: { dietaryType: "standard" },
  },
});
const admin = await call("/api/auth/login", { method: "POST", body: { email: ADMIN_EMAIL, password: ADMIN_PASSWORD } });
const list = (await call("/api/admin/subscriptions", { cookie: admin.cookie })).json;
const row = (list.subscriptions ?? list.rows ?? list).find((r) => r.subscription.leadReferenceCode === lead.json.leadReferenceCode);
await call(`/api/admin/subscriptions/${row.subscription.id}`, { method: "POST", cookie: admin.cookie, body: { action: "confirm" } });
console.log(email);
