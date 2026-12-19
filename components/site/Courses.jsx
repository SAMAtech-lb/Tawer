"use client";
/* Course cards with category filters.
 * - a normal course: description, duration, starting price, "Enquire" (WhatsApp, or the corporate / custom form)
 * - exam prep (category "exam"): only the expected time, no price or details, "Ask on WhatsApp"
 * Status (set in the dashboard):
 * - "available": as above
 * - "disabled": the card is greyed out, "Not available right now", no button
 * - "soon": greyed out too, with a "Coming soon" badge and an "I'm interested" button (WhatsApp, or its form)
 * Courses marked hidden in the dashboard are not shown. */
import Image from "next/image";
import { useState } from "react";
import Rich from "../Rich";
import { useSite } from "./SiteContext";
import { OpenFormLink } from "./Effects";
import { arr, plain, U } from "@/lib/site-helpers";

const FILTERS = [["all", "filter.all", "All courses"], ["adults", "filter.adults", "Adults"], ["kids", "filter.kids", "Kids & Teens"],
  ["business", "filter.business", "Business"], ["exam", "filter.exam", "Exam prep"]];

/* The card's button: a form for corporate / custom courses, otherwise WhatsApp with a ready-made message. */
function CourseButton({ c, msg, children, label }) {
  const { wa } = useSite();
  if (c.action === "corporate" || c.action === "custom") return <OpenFormLink form={c.action} className="course__btn" aria-label={label}>{children}</OpenFormLink>;
  return <a {...wa(msg, { course: plain(c.title) })} className="course__btn" aria-label={label}>{children}</a>;
}

export default function Courses({ courses }) {
  const { t } = useSite();
  const [filter, setFilter] = useState("all");
  const items = arr(courses.items).filter((c) => !c.hidden && (filter === "all" || c.cat === filter));
  return (
    <section className="section" id="courses">
      <div className="container">
        <div className="title title--row reveal">
          <div>
            <span className="label"><Rich text={courses.label} /></span>
            <h2 className="h2"><Rich text={courses.title} /></h2>
          </div>
          <div className="filters">
            {FILTERS.map(([f, key, en]) => (
              <button key={f} className={f === filter ? "active" : undefined} aria-pressed={f === filter} onClick={() => setFilter(f)}>{t(key, en)}</button>
            ))}
          </div>
        </div>
        <div className="courses">
          {items.map((c, k) => {
            const soon = c.status === "soon", off = soon || c.status === "disabled", exam = c.cat === "exam", title = plain(c.title);
            let foot;
            if (off && !soon) {
              foot = <span className="course__off">{t("course.unavailable", "Not available right now")}</span>;
            } else if (soon) {
              foot = <>
                <span className="course__soon">{t("course.soonNote", "Opening soon")}</span>
                <CourseButton c={c} msg="wa.interest" label={t("course.interestAria", "I'm interested in {title}", { title })}>
                  {t("course.interest", "I'm interested")} <i className="ri-arrow-right-up-line" />
                </CourseButton>
              </>;
            } else if (exam) {
              foot = <>
                <CourseButton c={c} msg="wa.exam" label={t("course.askAria", "Ask about {title} on WhatsApp", { title })}>
                  <i className="ri-whatsapp-line" /> {t("course.ask", "Ask on WhatsApp")}
                </CourseButton>
              </>;
            } else {
              foot = <>
                <span className="course__price">
                  {c.price || c.price === 0
                    ? <><small>{t("course.from", "from")}</small> ${c.price}<small>{t("course.perCourse", "per course")}</small></>
                    : t("course.quote", "Custom quote")}
                </span>
                <CourseButton c={c} msg="wa.course" label={t("course.enquireAria", "Enquire about {title}", { title })}>
                  {t("course.enquire", "Enquire")} <i className="ri-arrow-right-up-line" />
                </CourseButton>
              </>;
            }
            const badge = soon ? t("course.soon", "Coming soon") : off ? "" : c.badge;
            return (
              <article className={"course" + (off ? " course--off" : "")} key={`${filter}-${k}`}>
                <div className="course__img">
                  <Image src={U(c.img, 600)} alt={title} width={600} height={413} sizes="(max-width: 600px) 92vw, (max-width: 991px) 46vw, 380px" />
                  {badge ? <span className={"course__badge" + (soon ? " course__badge--soon" : "")}><Rich text={badge} /></span> : null}
                </div>
                <div className="course__body">
                  <span className="course__lvl"><i className="ri-bar-chart-fill" /> <Rich text={c.level} /></span>
                  <h3><Rich text={c.title} /></h3>
                  {exam
                    ? <div className="course__time">
                        <i className="ri-time-line" />
                        <div>
                          <small>{t("course.expected", "Expected time")}</small>
                          <b><Rich text={c.dur} /></b>
                          <small>{t("course.expectedNote", "Depends on your starting level and goal.")}</small>
                        </div>
                      </div>
                    : <>
                        <p><Rich text={c.desc} /></p>
                        <div className="course__meta">
                          <span><i className="ri-time-line" /> <Rich text={c.dur} /></span>
                          <span><i className="ri-live-line" /> <Rich text={c.mode} /></span>
                        </div>
                      </>}
                  <div className="course__foot">{foot}</div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
