/* Digital products (e-books, workbooks, guides…) sold for a one-time price.
 * The admin can prepare them in the dashboard and only show the section when it is ready ("show" switch);
 * single products can be hidden too. "Buy" opens the product's own payment link if one is set
 * (e.g. a Stripe / Gumroad / Lemon Squeezy page), otherwise WhatsApp with a ready-made message. */
import Rich from "../Rich";
import { arr, plain, safeUrl } from "@/lib/site-helpers";

/* Product types: the icon and the label shown on the card (the label is translated with t()). */
export const PRODUCT_TYPES = {
  ebook: ["ri-book-open-line", "E-book"],
  workbook: ["ri-draft-line", "Workbook"],
  guide: ["ri-file-list-3-line", "Guide"],
  audio: ["ri-headphone-line", "Audio"],
  video: ["ri-video-line", "Video course"],
  bundle: ["ri-stack-line", "Bundle"],
};

export default function Products({ C, t, wa }) {
  const p = C.products || {};
  const items = arr(p.items).filter((x) => x && !x.hidden && plain(x.title));
  if (!p.show || !items.length) return null;
  return (
    <section className="section" id="products">
      <div className="container">
        <div className="title reveal">
          <span className="label"><Rich text={p.label} /></span>
          <h2 className="h2"><Rich text={p.title} /></h2>
          {p.text ? <p><Rich text={p.text} /></p> : null}
        </div>
        <div className="products">
          {items.map((x, i) => {
            const [icon, typeEn] = PRODUCT_TYPES[x.type] || PRODUCT_TYPES.ebook;
            const name = plain(x.title);
            const url = x.buyUrl ? safeUrl(x.buyUrl) : "";
            const link = url && url !== "#"
              ? { href: url, ...(/^https?:/i.test(url) ? { target: "_blank", rel: "noopener" } : {}) }
              : wa("wa.product", { product: name });
            return (
              <article className="product reveal" key={i}>
                <div className="product__head">
                  <span className="product__icon"><i className={icon} /></span>
                  <span className="product__type">{t(`ptype.${x.type || "ebook"}`, typeEn)}</span>
                  {x.tag ? <span className="product__tag"><Rich text={x.tag} /></span> : null}
                </div>
                <h3><Rich text={x.title} /></h3>
                <p><Rich text={x.desc} /></p>
                <div className="product__foot">
                  <div className="product__price">
                    {x.price || x.price === 0
                      ? <><b>${x.price}</b><small>{t("product.oneTime", "one-time payment")}</small></>
                      : <b className="product__quote">{t("product.onRequest", "Price on request")}</b>}
                  </div>
                  <a {...link} className="btn btn--orange" aria-label={t("product.buyAria", "Buy {title}", { title: name })}>
                    {url && url !== "#"
                      ? <><i className="ri-shopping-bag-3-line" /> {t("product.buy", "Buy now")}</>
                      : <><i className="ri-whatsapp-line" /> {t("product.buyWa", "Buy on WhatsApp")}</>}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
        {p.note ? <p className="plans__note"><i className="ri-information-line" /> <span><Rich text={p.note} /></span></p> : null}
      </div>
    </section>
  );
}
