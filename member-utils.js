(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.MemberUtils = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function normalizeId(value) {
    return value == null ? "" : String(value).trim();
  }

  function normalizeName(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");
  }

  function normalizeMembers(payload) {
    if (Array.isArray(payload)) return payload;
    if (Array.isArray(payload?.data)) return payload.data;
    if (Array.isArray(payload?.members)) return payload.members;
    return [];
  }

  function findById(members, id) {
    const expected = normalizeId(id);
    return members.find((member) => normalizeId(member.id ?? member.ID ?? member.Id) === expected) || null;
  }

  function findByName(members, name) {
    const expected = normalizeName(name);
    return members.find((member) => normalizeName(member.name) === expected) || null;
  }

  function fillMemberSelect(select, members, options = {}) {
    const { selfId = "", emptyLabel = "(Tidak ada)" } = options;
    const self = normalizeId(selfId);

    select.innerHTML = "";
    select.insertAdjacentHTML("beforeend", `<option value="">${emptyLabel}</option>`);

    members
      .slice()
      .sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "id"))
      .forEach((member) => {
        const id = normalizeId(member.id ?? member.ID ?? member.Id);
        if (!id || id === self) return;

        const option = document.createElement("option");
        option.value = id;
        option.textContent = member.name || id;
        select.appendChild(option);
      });
  }

  return {
    normalizeId,
    normalizeName,
    normalizeMembers,
    findById,
    findByName,
    fillMemberSelect,
  };
});
