"use client";

import * as React from "react";
import { Download, Plus, Search, ArrowRight } from "lucide-react";
import { Button, IconButton } from "@/components/ui/button";
import { Badge, Chip } from "@/components/ui/badge";
import { TextField, TextArea } from "@/components/ui/text-field";
import { Select } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Radio, RadioGroup } from "@/components/ui/radio";
import { Switch } from "@/components/ui/switch";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Tabs, TabList, Tab, TabPanel } from "@/components/ui/tabs";
import { Callout } from "@/components/ui/callout";
import { Dialog } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Skeleton, SkeletonText } from "@/components/ui/skeleton";
import { PriceChange, Money } from "@/components/ui/price-change";

/* ─────────────────────────── Button ─────────────────────────── */

// #region button-variants
function ButtonVariants() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="primary">주문하기</Button>
      <Button variant="secondary">관심종목</Button>
      <Button variant="outline">자세히</Button>
      <Button variant="ghost">취소</Button>
      <Button variant="danger">매도</Button>
      <Button variant="brand">이벤트 참여</Button>
    </div>
  );
}
// #endregion

// #region button-sizes
function ButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  );
}
// #endregion

// #region button-states
function ButtonStates() {
  const [loading, setLoading] = React.useState(false);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        loading={loading}
        onClick={() => {
          setLoading(true);
          setTimeout(() => setLoading(false), 1800);
        }}
      >
        매수 주문
      </Button>
      <Button disabled>비활성</Button>
      <Button variant="outline" loading>
        조회 중
      </Button>
    </div>
  );
}
// #endregion

// #region button-icons
function ButtonIcons() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button prefixIcon={<Plus className="size-4" />}>종목 추가</Button>
      <Button variant="outline" suffixIcon={<ArrowRight className="size-4" />}>
        전체 보기
      </Button>
      <IconButton label="다운로드" variant="outline">
        <Download className="size-4" />
      </IconButton>
    </div>
  );
}
// #endregion

// #region button-full
function ButtonFullWidth() {
  return (
    <div className="mx-auto max-w-xs">
      <Button size="lg" fullWidth>
        20,000원 매수하기
      </Button>
    </div>
  );
}
// #endregion

/* ─────────────────────────── Badge ─────────────────────────── */

// #region badge-tones
function BadgeTones() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge tone="neutral">일반</Badge>
      <Badge tone="accent">신규</Badge>
      <Badge tone="brand">이벤트</Badge>
      <Badge tone="success">체결</Badge>
      <Badge tone="warning">정정</Badge>
      <Badge tone="danger">거래정지</Badge>
    </div>
  );
}
// #endregion

// #region badge-variants
function BadgeVariants() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge tone="accent" variant="soft">
        soft
      </Badge>
      <Badge tone="accent" variant="solid">
        solid
      </Badge>
      <Badge tone="accent" variant="outline">
        outline
      </Badge>
    </div>
  );
}
// #endregion

// #region chip-filter
function ChipFilter() {
  const [selected, setSelected] = React.useState("전체");
  const filters = ["전체", "국내주식", "해외주식", "채권", "펀드"];
  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((f) => (
        <Chip key={f} selected={selected === f} onClick={() => setSelected(f)}>
          {f}
        </Chip>
      ))}
    </div>
  );
}
// #endregion

/* ────────────────────────── TextField ────────────────────────── */

// #region text-field-basic
function TextFieldBasic() {
  return (
    <div className="flex max-w-sm flex-col gap-4">
      <TextField label="종목명" placeholder="종목명 또는 코드를 입력하세요" />
      <TextField
        label="검색"
        placeholder="검색어 입력"
        prefixIcon={<Search className="size-4" />}
      />
      <TextField label="계좌 별칭" defaultValue="주력 계좌" maxLength={20} showCount />
    </div>
  );
}
// #endregion

// #region text-field-numeric
function TextFieldNumeric() {
  return (
    <div className="flex max-w-sm flex-col gap-4">
      <TextField label="주문 수량" numeric suffix="주" defaultValue="120" />
      <TextField label="주문 단가" numeric suffix="원" defaultValue="72,400" />
    </div>
  );
}
// #endregion

// #region text-field-error
function TextFieldError() {
  return (
    <div className="flex max-w-sm flex-col gap-4">
      <TextField
        label="주문 수량"
        numeric
        suffix="주"
        defaultValue="9,999"
        required
        error="주문 가능 수량(1,240주)을 초과했습니다."
      />
      <TextField label="계좌번호" defaultValue="230-01-234567" readOnly />
      <TextArea
        label="메모"
        description="매매 이유를 기록해두면 나중에 복기할 때 도움이 됩니다."
        placeholder="예) 실적 발표 후 분할 매수"
      />
    </div>
  );
}
// #endregion

/* ─────────────────────────── Select ─────────────────────────── */

// #region select-basic
function SelectBasic() {
  return (
    <div className="flex max-w-sm flex-col gap-4">
      <Select label="주문 유형" defaultValue="limit">
        <option value="limit">지정가</option>
        <option value="market">시장가</option>
        <option value="condition">조건부지정가</option>
      </Select>
      <Select label="출금 계좌" placeholder="계좌를 선택하세요" />
      <Select
        label="기간"
        defaultValue="1m"
        error="조회 가능 기간을 벗어났습니다."
      >
        <option value="1m">최근 1개월</option>
        <option value="3m">최근 3개월</option>
      </Select>
    </div>
  );
}
// #endregion

/* ────────────────────── Checkbox / Radio ────────────────────── */

// #region checkbox-basic
function CheckboxBasic() {
  return (
    <div className="flex flex-col gap-3">
      <Checkbox label="관심종목에 추가" defaultChecked />
      <Checkbox
        label="야간 알림 받기"
        description="22시 이후에도 체결 알림을 보냅니다."
      />
      <Checkbox label="선택 불가" disabled />
    </div>
  );
}
// #endregion

// #region checkbox-indeterminate
function CheckboxIndeterminate() {
  const terms = ["서비스 이용약관 (필수)", "개인정보 처리방침 (필수)", "마케팅 수신 (선택)"];
  const [checked, setChecked] = React.useState([true, false, false]);
  const all = checked.every(Boolean);
  const some = checked.some(Boolean) && !all;

  return (
    <div className="flex max-w-sm flex-col gap-3">
      <Checkbox
        label="약관 전체 동의"
        checked={all}
        indeterminate={some}
        onChange={(e) => setChecked(checked.map(() => e.target.checked))}
      />
      <div className="flex flex-col gap-3 border-t border-border pt-3">
        {terms.map((term, i) => (
          <Checkbox
            key={term}
            label={term}
            size="sm"
            checked={checked[i]}
            onChange={(e) =>
              setChecked(checked.map((c, j) => (i === j ? e.target.checked : c)))
            }
          />
        ))}
      </div>
    </div>
  );
}
// #endregion

// #region radio-basic
function RadioBasic() {
  const [value, setValue] = React.useState("limit");
  return (
    <RadioGroup label="주문 유형">
      <Radio
        name="order-type"
        value="limit"
        label="지정가"
        description="원하는 가격을 직접 지정합니다."
        checked={value === "limit"}
        onChange={(e) => setValue(e.target.value)}
      />
      <Radio
        name="order-type"
        value="market"
        label="시장가"
        description="현재 호가로 즉시 체결합니다."
        checked={value === "market"}
        onChange={(e) => setValue(e.target.value)}
      />
      <Radio name="order-type" value="reserved" label="예약 주문" disabled />
    </RadioGroup>
  );
}
// #endregion

/* ─────────────────────────── Switch ─────────────────────────── */

// #region switch-basic
function SwitchBasic() {
  return (
    <div className="flex items-center gap-6">
      <Switch label="알림 받기" defaultChecked />
      <Switch label="Small" size="sm" />
      <Switch label="비활성" disabled />
    </div>
  );
}
// #endregion

// #region switch-settings
function SwitchSettings() {
  return (
    <div className="flex max-w-md flex-col divide-y divide-border rounded-lg border border-border">
      <div className="p-4">
        <Switch
          justified
          defaultChecked
          label="체결 알림"
          description="주문이 체결되면 푸시로 알려드립니다."
        />
      </div>
      <div className="p-4">
        <Switch
          justified
          label="목표가 도달 알림"
          description="설정한 가격에 도달하면 알려드립니다."
        />
      </div>
      <div className="p-4">
        <Switch justified label="마케팅 정보 수신" description="혜택·이벤트 소식" />
      </div>
    </div>
  );
}
// #endregion

/* ────────────────── SegmentedControl / Tabs ────────────────── */

// #region segmented-basic
function SegmentedBasic() {
  const [period, setPeriod] = React.useState("1m");
  return (
    <div className="flex flex-col gap-4">
      <SegmentedControl
        aria-label="조회 기간"
        value={period}
        onValueChange={setPeriod}
        items={[
          { value: "1d", label: "1일" },
          { value: "1w", label: "1주" },
          { value: "1m", label: "1개월" },
          { value: "3m", label: "3개월" },
          { value: "1y", label: "1년" },
        ]}
      />
      <p className="text-[13px] text-fg-subtle">선택된 기간: {period}</p>
    </div>
  );
}
// #endregion

// #region tabs-basic
function TabsBasic() {
  return (
    <Tabs defaultValue="holdings">
      <TabList>
        <Tab value="holdings">보유 종목</Tab>
        <Tab value="orders">주문 내역</Tab>
        <Tab value="history">거래 내역</Tab>
      </TabList>
      <TabPanel value="holdings">
        <p className="text-sm text-fg-muted">보유 종목 12개 · 평가금액 34,820,000원</p>
      </TabPanel>
      <TabPanel value="orders">
        <p className="text-sm text-fg-muted">미체결 주문 2건</p>
      </TabPanel>
      <TabPanel value="history">
        <p className="text-sm text-fg-muted">최근 3개월 거래 내역이 없습니다.</p>
      </TabPanel>
    </Tabs>
  );
}
// #endregion

/* ────────────────────────── Callout ────────────────────────── */

// #region callout-tones
function CalloutTones() {
  return (
    <div className="flex flex-col gap-3">
      <Callout tone="info" title="예수금 안내">
        해외주식 결제는 영업일 기준 3일이 소요됩니다.
      </Callout>
      <Callout tone="success">주문이 정상적으로 접수되었습니다.</Callout>
      <Callout tone="warning" title="투자 유의">
        이 종목은 변동성 완화장치(VI)가 발동된 적이 있습니다.
      </Callout>
      <Callout tone="danger" title="거래 정지">
        해당 종목은 현재 거래가 정지되어 주문할 수 없습니다.
      </Callout>
      <Callout tone="tip">
        관심종목을 그룹으로 나누면 시세 화면을 더 빠르게 훑을 수 있어요.
      </Callout>
    </div>
  );
}
// #endregion

/* ─────────────────────────── Dialog ─────────────────────────── */

// #region dialog-basic
function DialogBasic() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        주문 확인 열기
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="매수 주문을 실행할까요?"
        description="주문 후에는 정정·취소만 가능합니다."
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              취소
            </Button>
            <Button onClick={() => setOpen(false)}>주문하기</Button>
          </>
        }
      >
        <dl className="flex flex-col gap-2 rounded-lg bg-bg-subtle p-4">
          <div className="flex justify-between">
            <dt className="text-fg-subtle">종목</dt>
            <dd className="font-medium text-fg">삼성전자</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-fg-subtle">수량</dt>
            <dd className="font-medium tabular-nums text-fg">120주</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-fg-subtle">주문 금액</dt>
            <dd>
              <Money value={8688000} />
            </dd>
          </div>
        </dl>
      </Dialog>
    </>
  );
}
// #endregion

/* ──────────────────── Progress / Skeleton ──────────────────── */

// #region progress-basic
function ProgressBasic() {
  return (
    <div className="flex max-w-md flex-col gap-6">
      <Progress label="목표 달성률" value={68} showValue />
      <Progress label="위험 노출도" value={82} showValue tone="danger" />
      <Progress value={30} size="sm" />
    </div>
  );
}
// #endregion

// #region skeleton-basic
function SkeletonBasic() {
  return (
    <div className="flex max-w-md flex-col gap-4 rounded-lg border border-border p-4">
      <div className="flex items-center gap-3">
        <Skeleton shape="circle" className="size-10" />
        <div className="flex-1">
          <Skeleton shape="text" className="w-28" />
          <Skeleton shape="text" className="mt-2 h-3 w-20" />
        </div>
        <Skeleton className="h-8 w-24" />
      </div>
      <SkeletonText lines={3} />
    </div>
  );
}
// #endregion

/* ────────────────────── PriceChange / Money ────────────────── */

// #region price-change-basic
function PriceChangeBasic() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <PriceChange change={1200} rate={1.68} />
      <PriceChange change={-850} rate={-1.14} />
      <PriceChange change={0} rate={0} />
      <PriceChange change={1200} rate={1.68} filled />
      <PriceChange change={-850} rate={-1.14} rateOnly />
    </div>
  );
}
// #endregion

// #region price-change-table
function PriceChangeTable() {
  const rows = [
    { name: "삼성전자", code: "005930", price: 72400, change: 1200, rate: 1.68 },
    { name: "SK하이닉스", code: "000660", price: 187500, change: -3500, rate: -1.83 },
    { name: "미래에셋증권", code: "006800", price: 8940, change: 0, rate: 0 },
    { name: "NAVER", code: "035420", price: 213000, change: 4500, rate: 2.16 },
  ];

  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-border text-left text-[13px] text-fg-subtle">
          <th className="py-2 font-medium">종목</th>
          <th className="py-2 text-right font-medium">현재가</th>
          <th className="py-2 text-right font-medium">전일대비</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-border-subtle">
        {rows.map((row) => (
          <tr key={row.code}>
            <td className="py-2.5">
              <span className="font-medium text-fg">{row.name}</span>
              <span className="ml-2 text-xs tabular-nums text-fg-subtle">
                {row.code}
              </span>
            </td>
            <td className="py-2.5 text-right font-semibold tabular-nums text-fg-strong">
              {row.price.toLocaleString("ko-KR")}
            </td>
            <td className="py-2.5 text-right">
              <PriceChange change={row.change} rate={row.rate} size="sm" />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
// #endregion

// #region money-basic
function MoneyBasic() {
  return (
    <div className="flex max-w-sm flex-col gap-3 rounded-lg border border-border p-5">
      <div className="flex items-baseline justify-between">
        <span className="text-[13px] text-fg-subtle">총 평가금액</span>
        <Money value={34820000} size="xl" />
      </div>
      <div className="flex items-baseline justify-between">
        <span className="text-[13px] text-fg-subtle">평가손익</span>
        <Money value={2418500} signed colored size="lg" />
      </div>
      <div className="flex items-baseline justify-between">
        <span className="text-[13px] text-fg-subtle">오늘 손익</span>
        <Money value={-184000} signed colored />
      </div>
    </div>
  );
}
// #endregion

/* ─────────────────────── 디스패처 ─────────────────────── */

const registry: Record<string, React.ComponentType> = {
  "button-variants": ButtonVariants,
  "button-sizes": ButtonSizes,
  "button-states": ButtonStates,
  "button-icons": ButtonIcons,
  "button-full": ButtonFullWidth,
  "badge-tones": BadgeTones,
  "badge-variants": BadgeVariants,
  "chip-filter": ChipFilter,
  "text-field-basic": TextFieldBasic,
  "text-field-numeric": TextFieldNumeric,
  "text-field-error": TextFieldError,
  "select-basic": SelectBasic,
  "checkbox-basic": CheckboxBasic,
  "checkbox-indeterminate": CheckboxIndeterminate,
  "radio-basic": RadioBasic,
  "switch-basic": SwitchBasic,
  "switch-settings": SwitchSettings,
  "segmented-basic": SegmentedBasic,
  "tabs-basic": TabsBasic,
  "callout-tones": CalloutTones,
  "dialog-basic": DialogBasic,
  "progress-basic": ProgressBasic,
  "skeleton-basic": SkeletonBasic,
  "price-change-basic": PriceChangeBasic,
  "price-change-table": PriceChangeTable,
  "money-basic": MoneyBasic,
};

export function Demo({ name }: { name: string }) {
  const Component = registry[name];
  if (!Component) {
    return (
      <p className="text-sm text-danger">
        데모 &lsquo;{name}&rsquo;를 찾을 수 없습니다.
      </p>
    );
  }
  return <Component />;
}
