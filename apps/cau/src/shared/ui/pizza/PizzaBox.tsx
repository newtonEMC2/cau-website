import type { ReactNode } from "react";

/** The takeaway box, with the seal they print on the lid. The lid opens on scroll (see box.css). */
export function PizzaBox({ children, slogan }: { children: ReactNode; slogan: string }) {
  return (
    <div className="box">
      <div className="box-body">
        <div className="box-base">{children}</div>
        <div aria-hidden className="box-front" />
        <div aria-hidden className="box-lid">
          <div className="box-lid-inside" />
          <div className="box-lid-outside">
            <div className="box-seal">
              <span className="box-seal-small">El</span>
              <span className="box-seal-name">Cau</span>
              <span className="box-seal-slogan">{slogan}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
