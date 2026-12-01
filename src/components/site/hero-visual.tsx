import Image from "next/image";
import type { HeroImage } from "@/types/config";

/**
 * Left half of the home hero. Set `heroImage` in src/config to show a photo;
 * until then this renders a code panel as a stand-in.
 */
export default function HeroVisual({ image }: { image?: HeroImage }) {
  if (image) {
    return (
      <div className="relative h-full min-h-[320px]">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          sizes="(min-width: 1024px) 43vw, 100vw"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className="flex h-full min-h-[320px] items-center overflow-hidden bg-[#14181b] px-6 py-10 sm:px-10"
      aria-hidden="true"
    >
      <pre className="font-mono text-[11px] leading-7 text-[#8b969e] sm:text-[13px]">
        <code>
          <span className="text-[#5fd0be]">def</span>{" "}
          <span className="text-[#ecece8]">send_payout</span>(payout):{"\n"}
          {"    "}
          <span className="text-[#5fd0be]">if</span> ledger.seen(payout.key):{"\n"}
          {"        "}
          <span className="text-[#5fd0be]">return</span> ledger.result(payout.key)
          {"\n\n"}
          {"    "}ledger.reserve(payout.key){"\n"}
          {"    "}
          <span className="text-[#5fd0be]">try</span>:{"\n"}
          {"        "}result = provider.transfer(payout){"\n"}
          {"    "}
          <span className="text-[#5fd0be]">except</span> Timeout:{"\n"}
          {"        "}
          <span className="text-[#66727a]"># Unknown is not failed. Check first.</span>
          {"\n"}
          {"        "}
          <span className="text-[#5fd0be]">return</span> reconcile.later(payout.key)
          {"\n\n"}
          {"    "}
          <span className="text-[#5fd0be]">return</span> ledger.settle(payout.key, result)
        </code>
      </pre>
    </div>
  );
}
