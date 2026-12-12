"use client";

import { useRef, useState } from "react";
import { addTestimonial } from "@/app/admin/actions";
import { AdIcon } from "./icons";
import { haptic, useAdminUi } from "./ui";

export default function TestimonialTools({ feedbackUrl }: { feedbackUrl: string }) {
  const { toast } = useAdminUi();
  const [open, setOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const copy = async () => {
    haptic(10);
    try {
      await navigator.clipboard.writeText(feedbackUrl);
      toast("Link copied");
    } catch {
      toast("Couldn't copy — long-press the link instead", "error");
    }
  };

  const waText = `Hi! Thank you for working with me. If you have a minute, I would love your feedback: ${feedbackUrl}`;

  return (
    <div className="ad-tools">
      <section className="ad-card ad-pad">
        <h2 className="ad-h2">Feedback link</h2>
        <p className="ad-hint">Send this to a client after the project. Their review arrives here as pending.</p>
        <div className="ad-linkbox ad-selectable">{feedbackUrl}</div>
        <div className="ad-row">
          <button type="button" className="ad-btn ad-btn-secondary" onClick={copy}>
            <AdIcon name="copy" /> Copy
          </button>
          <a
            className="ad-btn ad-btn-wa"
            href={`https://wa.me/?text=${encodeURIComponent(waText)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => haptic(8)}
          >
            <AdIcon name="chat" /> Share
          </a>
        </div>
      </section>

      <section className={`ad-card ad-add${open ? " is-open" : ""}`}>
        <button
          type="button"
          className="ad-add-head"
          aria-expanded={open}
          onClick={() => {
            haptic(6);
            setOpen(!open);
          }}
        >
          <span className="ad-add-plus">
            <AdIcon name="plus" />
          </span>
          Add a testimonial
          <AdIcon name="chevron" className="ad-chevron" />
        </button>
        <div className="ad-collapse">
          <div className="ad-collapse-inner">
            <form
              ref={formRef}
              className="ad-form"
              action={async (fd) => {
                try {
                  await addTestimonial(fd);
                  formRef.current?.reset();
                  setOpen(false);
                  toast("Testimonial added");
                } catch {
                  toast("Couldn't add. Try again.", "error");
                }
              }}
            >
              <p className="ad-hint">Only add testimonials the client has given written permission for.</p>
              <label className="ad-label">
                Name *
                <input name="name" required maxLength={100} className="ad-input" autoComplete="off" />
              </label>
              <label className="ad-label">
                Role / Company
                <input name="role" maxLength={150} className="ad-input" autoComplete="off" />
              </label>
              <label className="ad-label">
                Testimonial *
                <textarea name="quote" required minLength={10} maxLength={1200} rows={4} className="ad-input" />
              </label>
              <label className="ad-check">
                <input type="checkbox" name="approved" />
                <span>Show on the site now</span>
              </label>
              <button type="submit" className="ad-btn ad-btn-primary ad-btn-block">
                Add testimonial
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}