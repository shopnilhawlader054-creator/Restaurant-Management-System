export function ParseServerErrors (data){
 const fe = {};
    let ge = "";

    if (!data) return { fe, ge };

    if (typeof data === "string") {
      return { fe, ge: data };
    }

    if (typeof data === "object") {
      Object.entries(data).forEach(([key, val]) => {
        const msg = Array.isArray(val)
          ? val.join(" ")
          : typeof val === "string"
            ? val
            : String(val);

        if (
          key === "detail" ||
          key === "non_field_errors" ||
          key === "message"
        ) {
          ge = msg;
        } else {
          fe[key] = msg;
        }
      });
    }

    return { fe, ge };
}