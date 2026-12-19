const number = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 2 });
const money = new Intl.NumberFormat("es-CO", { style: "currency", currency: "USD" });
// En UTC, que es como vienen las velas.
const date = new Intl.DateTimeFormat("es-CO", {
  dateStyle: "short",
  timeStyle: "short",
  timeZone: "UTC",
});

export const formatNumber = (value: number) => number.format(value);
export const formatMoney = (value: number) => money.format(value);
// Si la API manda la fecha sin zona, se interpreta como UTC.
export const formatDate = (iso: string) =>
  date.format(new Date(/(Z|[+-]\d\d:\d\d)$/.test(iso) ? iso : `${iso}Z`));
