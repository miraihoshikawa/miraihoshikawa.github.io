import { Fragment } from "react";

/**
 * 自己紹介文。\n はそのまま改行し、{ } で囲んだ語句はスマホでも途中で折り返さない
 * （例：「学んだの／ち」「研／究」のような切れ方を防ぐ）。
 */
export function BioText({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((line, i) => (
        <Fragment key={i}>
          {i > 0 && <br />}
          {line.split(/(\{[^}]+\})/).map((seg, j) =>
            seg.startsWith("{") ? (
              <span key={j} className="whitespace-nowrap">
                {seg.slice(1, -1)}
              </span>
            ) : (
              seg
            )
          )}
        </Fragment>
      ))}
    </>
  );
}
