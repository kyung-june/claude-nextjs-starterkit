import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const STACK = [
  { name: "Next.js 16", desc: "App Router + Turbopack" },
  { name: "TypeScript", desc: "정적 타입 검사" },
  { name: "Tailwind CSS v4", desc: "CSS-first 유틸리티 클래스" },
  { name: "shadcn/ui", desc: "접근성 기반 컴포넌트" },
  { name: "lucide-react", desc: "일관된 아이콘 세트" },
  { name: "next-themes", desc: "라이트 / 다크 / 시스템 테마" },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between border-b px-6 py-4">
        <span className="font-semibold tracking-tight">
          Next.js Starter Kit
        </span>
        <ModeToggle />
      </header>

      <main className="flex flex-1 flex-col items-center justify-center gap-10 px-6 py-16">
        <div className="space-y-3 text-center">
          <h1 className="text-4xl font-bold tracking-tight">
            빠른 시작을 위한 스타터 킷
          </h1>
          <p className="text-muted-foreground max-w-md text-lg">
            자주 쓰는 스택이 미리 구성되어 있습니다. 바로 개발을 시작하세요.
          </p>
        </div>

        <div className="grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STACK.map(({ name, desc }) => (
            <Card key={name}>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">{name}</CardTitle>
                <CardDescription>{desc}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle>시작할 준비가 되었나요?</CardTitle>
            <CardDescription>
              <code className="bg-muted rounded px-1 py-0.5 text-sm">
                src/app/page.tsx
              </code>
              를 수정하여 개발을 시작하세요.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-sm">
              모든 shadcn/ui 컴포넌트, Tailwind v4 유틸리티, 다크모드가 즉시
              사용 가능합니다.
            </p>
          </CardContent>
          <CardFooter className="gap-2">
            <Button>시작하기</Button>
            <Button variant="outline">문서 보기</Button>
          </CardFooter>
        </Card>
      </main>
    </div>
  );
}
