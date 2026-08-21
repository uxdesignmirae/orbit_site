import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-32 text-center">
      <p className="font-mono text-[13px] font-semibold text-accent">404</p>
      <h1 className="mt-3 text-[28px] font-bold tracking-[-0.03em] text-fg-strong">
        궤도를 벗어났습니다
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-fg-muted">
        찾으시는 문서가 이동했거나 아직 작성되지 않았습니다.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/">
          <Button>홈으로</Button>
        </Link>
        <Link href="/docs/get-started/overview">
          <Button variant="outline">문서 보기</Button>
        </Link>
      </div>
    </div>
  );
}
