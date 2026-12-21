import { getReadyMade, type ReadyMadeCategoryId } from '../data/ready-made';

interface ProductVisualProps {
  id: string;
  className?: string;
}

const READY_MADE_ART: Record<ReadyMadeCategoryId, string> = {
  websites: 'launch-site',
  storefronts: 'storefront',
  apps: 'mobile-app',
  automation: 'web-app',
};

const DISPLAY = 'var(--font-display)';
const BODY = 'var(--font-body)';

function LaunchSiteArt({ readyMade = false }: { readyMade?: boolean }) {
  return (
    <svg viewBox="0 0 520 320" role="presentation">
      <g transform="rotate(-2 260 160)">
        <rect x="88" y="38" width="354" height="216" rx="16" fill="#FFFFFF" fillOpacity="0.32" />
        <rect x="76" y="52" width="356" height="218" rx="14" fill="#F7F4EE" />
        <line x1="76" y1="80" x2="432" y2="80" stroke="#13120F" strokeOpacity="0.1" />
        <circle cx="94" cy="66" r="3.5" fill="#13120F" fillOpacity="0.25" />
        <circle cx="106" cy="66" r="3.5" fill="#13120F" fillOpacity="0.18" />
        <circle cx="118" cy="66" r="3.5" fill="#13120F" fillOpacity="0.12" />
        <rect x="162" y="59" width="132" height="13" rx="6.5" fill="#13120F" fillOpacity="0.07" />
        <text x="228" y="68" textAnchor="middle" fontFamily={BODY} fontSize="7" fill="#13120F" fillOpacity="0.55">
          yourbusiness.com
        </text>

        <text x="98" y="106" fontFamily={DISPLAY} fontSize="14" fontWeight="700" fill="#13120F" letterSpacing="-0.4">
          yourbrand
        </text>
        <rect x="270" y="98" width="24" height="4" rx="2" fill="#13120F" fillOpacity="0.35" />
        <rect x="302" y="98" width="28" height="4" rx="2" fill="#13120F" fillOpacity="0.2" />
        <rect x="346" y="88" width="68" height="20" rx="10" fill="#13120F" />
        <text x="380" y="101" textAnchor="middle" fontFamily={BODY} fontSize="7.5" fontWeight="600" fill="#F7F4EE">
          Let’s talk
        </text>

        <rect x="262" y="126" width="152" height="120" rx="12" fill="#DCE4FF" />
        <circle cx="366" cy="158" r="22" fill="#FFB38A" />
        <path d="M278 246V204c0-28 22-48 58-48s64 24 64 58v32Z" fill="#2C46FF" />
        <path d="M300 224c19-10 51-13 82-3" stroke="#F7F4EE" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.55" />

        <text x="98" y="150" fontFamily={DISPLAY} fontSize="26" fontWeight="700" fill="#13120F" letterSpacing="-1.2">
          Make room for
        </text>
        <text x="98" y="177" fontFamily={DISPLAY} fontSize="26" fontWeight="700" fill="#13120F" letterSpacing="-1.2">
          better work.
        </text>
        <rect x="98" y="191" width="128" height="5" rx="2.5" fill="#13120F" fillOpacity="0.16" />
        <rect x="98" y="202" width="94" height="5" rx="2.5" fill="#13120F" fillOpacity="0.1" />
        <rect x="98" y="222" width="90" height="26" rx="13" fill="#FF5A36" />
        <text x="143" y="238" textAnchor="middle" fontFamily={BODY} fontSize="8.5" fontWeight="700" fill="#13120F">
          Book a call
        </text>
        <circle cx="230" cy="235" r="12" fill="none" stroke="#13120F" strokeOpacity="0.22" />
        <path d="M226 235h8m-3-3 3 3-3 3" stroke="#13120F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

        <g transform="rotate(5 424 232)">
          <rect x="384" y="148" width="86" height="160" rx="19" fill="#13120F" />
          <rect x="390" y="156" width="74" height="144" rx="13" fill="#F7F4EE" />
          <rect x="413" y="162" width="28" height="7" rx="3.5" fill="#13120F" />
          <text x="400" y="191" fontFamily={DISPLAY} fontSize="10" fontWeight="700" fill="#13120F">
            yourbrand
          </text>
          <rect x="400" y="200" width="54" height="38" rx="8" fill="#D9FF4A" />
          <text x="407" y="216" fontFamily={BODY} fontSize="6" fontWeight="700" fill="#13120F" letterSpacing="0.6">
            NEW
          </text>
          <text x="407" y="228" fontFamily={DISPLAY} fontSize="8.5" fontWeight="700" fill="#13120F">
            Faster site.
          </text>
          <rect x="400" y="248" width="50" height="5" rx="2.5" fill="#13120F" fillOpacity="0.15" />
          <rect x="400" y="258" width="36" height="5" rx="2.5" fill="#13120F" fillOpacity="0.1" />
          <rect x="400" y="274" width="54" height="17" rx="8.5" fill="#13120F" />
          <text x="427" y="285" textAnchor="middle" fontFamily={BODY} fontSize="6.5" fontWeight="600" fill="#F7F4EE">
            Get started
          </text>
        </g>

        <g>
          <rect x="322" y="22" width="134" height="30" rx="15" fill="#13120F" />
          <circle cx="340" cy="37" r="4" fill="#D9FF4A" />
          <text x="352" y="40.5" fontFamily={BODY} fontSize="9.5" fontWeight="600" fill="#F7F4EE">
            {readyMade ? 'Ships in 24h' : 'Live in 14 days'}
          </text>
        </g>
        <path d="M242 228l17 6-7 3-3 7z" fill="#13120F" stroke="#F7F4EE" strokeWidth="2" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

function StorefrontArt() {
  return (
    <svg viewBox="0 0 520 320" role="presentation">
      <rect x="48" y="42" width="424" height="252" rx="16" fill="#13120F" fillOpacity="0.14" />
      <rect x="48" y="36" width="424" height="252" rx="16" fill="#F7F4EE" />
      <line x1="48" y1="64" x2="472" y2="64" stroke="#13120F" strokeOpacity="0.1" />
      <circle cx="66" cy="50" r="3.5" fill="#13120F" fillOpacity="0.25" />
      <circle cx="78" cy="50" r="3.5" fill="#13120F" fillOpacity="0.18" />
      <circle cx="90" cy="50" r="3.5" fill="#13120F" fillOpacity="0.12" />
      <rect x="206" y="44" width="108" height="12" rx="6" fill="#13120F" fillOpacity="0.07" />
      <text x="260" y="52.5" textAnchor="middle" fontFamily={BODY} fontSize="6.6" fill="#13120F" fillOpacity="0.55">
        goods.shop
      </text>

      <text x="70" y="95" fontFamily={DISPLAY} fontSize="19" fontWeight="700" fill="#13120F" letterSpacing="-0.6">
        goods.
      </text>
      <rect x="188" y="86" width="28" height="4" rx="2" fill="#13120F" fillOpacity="0.32" />
      <rect x="228" y="86" width="34" height="4" rx="2" fill="#13120F" fillOpacity="0.18" />
      <rect x="274" y="86" width="24" height="4" rx="2" fill="#13120F" fillOpacity="0.18" />
      <rect x="414" y="76" width="42" height="22" rx="11" fill="#13120F" />
      <text x="435" y="90" textAnchor="middle" fontFamily={BODY} fontSize="7" fontWeight="600" fill="#F7F4EE">
        Bag · 2
      </text>

      <rect x="70" y="106" width="384" height="58" rx="11" fill="#13120F" />
      <text x="86" y="130" fontFamily={DISPLAY} fontSize="15" fontWeight="700" fill="#F7F4EE" letterSpacing="-0.3">
        The everyday edit.
      </text>
      <text x="86" y="146" fontFamily={BODY} fontSize="7.5" fill="#F7F4EE" fillOpacity="0.62">
        New colours. Same easy carry.
      </text>
      <circle cx="428" cy="135" r="13" fill="#D9FF4A" />
      <path d="M423 135h10m-4-4 4 4-4 4" stroke="#13120F" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      <g>
        <rect x="70" y="178" width="118" height="94" rx="10" fill="#FFFFFF" stroke="#13120F" strokeOpacity="0.1" />
        <rect x="78" y="186" width="102" height="48" rx="7" fill="#2C46FF" />
        <path d="M112 194h30l6 28h-42Z" fill="#F7F4EE" />
        <path d="M118 196c0-8 4-12 9-12s9 4 9 12" stroke="#13120F" strokeWidth="2" fill="none" />
        <text x="80" y="250" fontFamily={BODY} fontSize="8" fontWeight="700" fill="#13120F">
          Market Tote
        </text>
        <text x="80" y="261" fontFamily={BODY} fontSize="7.5" fill="#13120F" fillOpacity="0.6">
          $64.00
        </text>
        <circle cx="171" cy="252" r="8" fill="#13120F" />
        <path d="M168 252h6m-3-3v6" stroke="#F7F4EE" strokeWidth="1.4" strokeLinecap="round" />
      </g>
      <g>
        <rect x="198" y="178" width="118" height="94" rx="10" fill="#FFFFFF" stroke="#13120F" strokeOpacity="0.1" />
        <rect x="206" y="186" width="102" height="48" rx="7" fill="#D9FF4A" />
        <rect x="228" y="192" width="36" height="34" rx="7" fill="#13120F" />
        <rect x="235" y="187" width="22" height="8" rx="4" fill="#13120F" />
        <text x="249" y="213" textAnchor="middle" fontFamily={DISPLAY} fontSize="9" fontWeight="700" fill="#D9FF4A">
          good
        </text>
        <text x="208" y="250" fontFamily={BODY} fontSize="8" fontWeight="700" fill="#13120F">
          Daily Cap
        </text>
        <text x="208" y="261" fontFamily={BODY} fontSize="7.5" fill="#13120F" fillOpacity="0.6">
          $38.00
        </text>
        <circle cx="299" cy="252" r="8" fill="#13120F" />
        <path d="M296 252h6m-3-3v6" stroke="#F7F4EE" strokeWidth="1.4" strokeLinecap="round" />
      </g>
      <g>
        <rect x="326" y="178" width="118" height="94" rx="10" fill="#FFFFFF" stroke="#13120F" strokeOpacity="0.1" />
        <rect x="334" y="186" width="102" height="48" rx="7" fill="#D7C6FF" />
        <rect x="362" y="195" width="18" height="32" rx="5" fill="#FF5A36" />
        <rect x="367" y="188" width="8" height="10" rx="2" fill="#13120F" />
        <rect x="365" y="205" width="12" height="9" rx="2" fill="#F7F4EE" />
        <text x="336" y="250" fontFamily={BODY} fontSize="8" fontWeight="700" fill="#13120F">
          Citrus Fizz
        </text>
        <text x="336" y="261" fontFamily={BODY} fontSize="7.5" fill="#13120F" fillOpacity="0.6">
          $18.00
        </text>
        <circle cx="427" cy="252" r="8" fill="#13120F" />
        <path d="M424 252h6m-3-3v6" stroke="#F7F4EE" strokeWidth="1.4" strokeLinecap="round" />
      </g>

      <g>
        <rect x="30" y="42" width="142" height="30" rx="15" fill="#13120F" fillOpacity="0.18" />
        <rect x="30" y="38" width="142" height="30" rx="15" fill="#13120F" />
        <circle cx="48" cy="53" r="8" fill="#D9FF4A" />
        <path d="M44.5 53l2.4 2.4 4.4-4.6" stroke="#13120F" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <text x="62" y="57" fontFamily={BODY} fontSize="9" fontWeight="600" fill="#F7F4EE">
          Order #1042 paid
        </text>
      </g>

      <g transform="rotate(5 437 192)">
        <rect x="380" y="126" width="118" height="158" rx="13" fill="#13120F" fillOpacity="0.18" />
        <rect x="376" y="120" width="118" height="158" rx="13" fill="#FFFFFF" />
        <rect x="384" y="128" width="102" height="70" rx="8" fill="#D9FF4A" />
        <path d="M416 146h38l8 36h-54Z" fill="#13120F" />
        <path d="M425 148c0-10 5-15 11-15s11 5 11 15" stroke="#13120F" strokeWidth="2.4" fill="none" />
        <text x="420" y="177" textAnchor="middle" fontFamily={DISPLAY} fontSize="8" fontWeight="700" fill="#D9FF4A">
          goods.
        </text>
        <text x="384" y="217" fontFamily={BODY} fontSize="10" fontWeight="700" fill="#13120F">
          Everyday Tote
        </text>
        <text x="384" y="232" fontFamily={BODY} fontSize="9.5" fontWeight="700" fill="#FF5A36">
          $84.00
        </text>
        <rect x="384" y="242" width="102" height="25" rx="12.5" fill="#13120F" />
        <text x="435" y="258" textAnchor="middle" fontFamily={BODY} fontSize="8" fontWeight="600" fill="#F7F4EE">
          + Add to bag
        </text>
      </g>

      <path d="M390 270l15 5-6 3-3 6z" fill="#13120F" stroke="#FFFFFF" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

function WebAppArt() {
  const bars = [22, 32, 18, 38, 28, 45, 34, 52, 40, 60];
  return (
    <svg viewBox="0 0 520 320" role="presentation">
      <rect x="34" y="42" width="452" height="248" rx="16" fill="#13120F" fillOpacity="0.13" />
      <rect x="34" y="36" width="452" height="248" rx="16" fill="#F7F4EE" />
      <path d="M34 64h88v220H50a16 16 0 0 1-16-16Z" fill="#13120F" />
      <path d="M34 52a16 16 0 0 1 16-16h56v12H34Z" fill="#13120F" />
      <circle cx="62" cy="50" r="3.5" fill="#F7F4EE" fillOpacity="0.35" />
      <circle cx="74" cy="50" r="3.5" fill="#F7F4EE" fillOpacity="0.25" />
      <circle cx="86" cy="50" r="3.5" fill="#F7F4EE" fillOpacity="0.15" />
      <rect x="136" y="44" width="106" height="12" rx="6" fill="#13120F" fillOpacity="0.07" />
      <text x="189" y="52.5" textAnchor="middle" fontFamily={BODY} fontSize="6.6" fill="#13120F" fillOpacity="0.55">
        app.yourco.com
      </text>

      <text x="50" y="94" fontFamily={DISPLAY} fontSize="16" fontWeight="700" fill="#D9FF4A">
        R.
      </text>
      <rect x="44" y="108" width="68" height="22" rx="7" fill="#FFFFFF" fillOpacity="0.12" />
      <rect x="52" y="115" width="8" height="8" rx="2" fill="#D9FF4A" />
      <rect x="66" y="117" width="32" height="4" rx="2" fill="#F7F4EE" fillOpacity="0.9" />
      <rect x="52" y="141" width="8" height="8" rx="2" fill="#F7F4EE" fillOpacity="0.25" />
      <rect x="66" y="143" width="38" height="4" rx="2" fill="#F7F4EE" fillOpacity="0.35" />
      <rect x="52" y="165" width="8" height="8" rx="2" fill="#F7F4EE" fillOpacity="0.25" />
      <rect x="66" y="167" width="28" height="4" rx="2" fill="#F7F4EE" fillOpacity="0.35" />
      <rect x="52" y="189" width="8" height="8" rx="2" fill="#F7F4EE" fillOpacity="0.25" />
      <rect x="66" y="191" width="34" height="4" rx="2" fill="#F7F4EE" fillOpacity="0.35" />
      <rect x="52" y="213" width="8" height="8" rx="2" fill="#F7F4EE" fillOpacity="0.25" />
      <rect x="66" y="215" width="24" height="4" rx="2" fill="#F7F4EE" fillOpacity="0.35" />
      <circle cx="62" cy="250" r="9" fill="#2C46FF" />
      <rect x="76" y="247" width="30" height="4" rx="2" fill="#F7F4EE" fillOpacity="0.6" />

      <text x="140" y="92" fontFamily={DISPLAY} fontSize="17" fontWeight="700" fill="#13120F" letterSpacing="-0.5">
        Overview
      </text>
      <text x="140" y="105" fontFamily={BODY} fontSize="7.5" fill="#13120F" fillOpacity="0.55">
        Here’s how the week is shaping up.
      </text>
      <rect x="388" y="78" width="84" height="22" rx="11" fill="#FFFFFF" stroke="#13120F" strokeOpacity="0.14" />
      <text x="430" y="92" textAnchor="middle" fontFamily={BODY} fontSize="7.5" fontWeight="600" fill="#13120F">
        This month⌄
      </text>

      <g>
        <rect x="140" y="116" width="98" height="54" rx="10" fill="#FFFFFF" stroke="#13120F" strokeOpacity="0.08" />
        <text x="152" y="133" fontFamily={BODY} fontSize="7" fill="#13120F" fillOpacity="0.55">
          Revenue
        </text>
        <text x="152" y="156" fontFamily={DISPLAY} fontSize="16" fontWeight="700" fill="#13120F" letterSpacing="-0.6">
          $24.8k
        </text>
        <rect x="202" y="144" width="28" height="14" rx="7" fill="#D9FF4A" />
        <text x="216" y="154" textAnchor="middle" fontFamily={BODY} fontSize="6.3" fontWeight="700" fill="#13120F">
          +12%
        </text>
      </g>
      <g>
        <rect x="250" y="116" width="98" height="54" rx="10" fill="#13120F" />
        <text x="262" y="133" fontFamily={BODY} fontSize="7" fill="#F7F4EE" fillOpacity="0.6">
          Active clients
        </text>
        <text x="262" y="156" fontFamily={DISPLAY} fontSize="16" fontWeight="700" fill="#F7F4EE" letterSpacing="-0.6">
          18
        </text>
        <rect x="312" y="144" width="28" height="14" rx="7" fill="#F7F4EE" fillOpacity="0.16" />
        <text x="326" y="154" textAnchor="middle" fontFamily={BODY} fontSize="6.3" fontWeight="700" fill="#D9FF4A">
          +3 new
        </text>
      </g>
      <g>
        <rect x="360" y="116" width="98" height="54" rx="10" fill="#FFFFFF" stroke="#13120F" strokeOpacity="0.08" />
        <text x="372" y="133" fontFamily={BODY} fontSize="7" fill="#13120F" fillOpacity="0.55">
          On-time delivery
        </text>
        <text x="372" y="156" fontFamily={DISPLAY} fontSize="16" fontWeight="700" fill="#13120F" letterSpacing="-0.6">
          94%
        </text>
        <circle cx="430" cy="149" r="11" fill="none" stroke="#13120F" strokeOpacity="0.1" strokeWidth="3.5" />
        <circle
          cx="430"
          cy="149"
          r="11"
          fill="none"
          stroke="#2C46FF"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="65 69"
          transform="rotate(-90 430 149)"
        />
      </g>

      <g>
        <rect x="140" y="182" width="206" height="90" rx="10" fill="#FFFFFF" stroke="#13120F" strokeOpacity="0.08" />
        <text x="152" y="200" fontFamily={BODY} fontSize="8" fontWeight="700" fill="#13120F">
          Revenue
        </text>
        <circle cx="300" cy="197" r="3" fill="#2C46FF" />
        <text x="308" y="199.5" fontFamily={BODY} fontSize="6.3" fill="#13120F" fillOpacity="0.55">
          This year
        </text>
        <line x1="152" y1="222" x2="334" y2="222" stroke="#13120F" strokeOpacity="0.07" />
        <line x1="152" y1="240" x2="334" y2="240" stroke="#13120F" strokeOpacity="0.07" />
        <line x1="152" y1="258" x2="334" y2="258" stroke="#13120F" strokeOpacity="0.12" />
        {bars.map((height, index) => (
          <rect
            key={index}
            x={156 + index * 17.5}
            y={258 - height}
            width="9.5"
            height={height}
            rx="3.5"
            fill={index === 9 ? '#D9FF4A' : index === 5 ? '#13120F' : '#2C46FF'}
            fillOpacity={index === 9 ? 1 : index === 5 ? 0.88 : 0.25 + index * 0.05}
          />
        ))}
      </g>

      <g>
        <rect x="358" y="182" width="100" height="90" rx="10" fill="#FFFFFF" stroke="#13120F" strokeOpacity="0.08" />
        {[0, 1, 2].map((row) => (
          <g key={row} transform={`translate(0 ${row * 27})`}>
            <circle cx="374" cy="200" r="8" fill={['#2C46FF', '#FF5A36', '#13120F'][row]} />
            <rect x="388" y="195" width="34" height="4" rx="2" fill="#13120F" fillOpacity="0.72" />
            <rect x="388" y="203" width="24" height="3.5" rx="1.75" fill="#13120F" fillOpacity="0.28" />
            <rect x="428" y="195" width="22" height="12" rx="6" fill={['#D9FF4A', '#D9FF4A', '#DCE4FF'][row]} />
          </g>
        ))}
      </g>

      <g>
        <rect x="342" y="24" width="154" height="30" rx="15" fill="#13120F" fillOpacity="0.16" />
        <rect x="340" y="20" width="154" height="30" rx="15" fill="#13120F" />
        <circle cx="358" cy="35" r="4" fill="#D9FF4A" />
        <text x="370" y="38.5" fontFamily={BODY} fontSize="9.5" fontWeight="600" fill="#F7F4EE">
          3 tasks automated
        </text>
      </g>
      <path d="M328 251l14 5-6 3-3 6z" fill="#13120F" stroke="#FFFFFF" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

function MobileAppArt() {
  return (
    <svg viewBox="0 0 520 320" role="presentation">
      <circle cx="90" cy="268" r="96" fill="#FFFFFF" fillOpacity="0.22" />
      <circle cx="474" cy="60" r="74" fill="#FFFFFF" fillOpacity="0.2" />

      <g transform="rotate(-3 208 160)">
        <rect x="142" y="28" width="136" height="276" rx="30" fill="#13120F" fillOpacity="0.18" />
        <rect x="138" y="22" width="136" height="276" rx="30" fill="#13120F" />
        <rect x="146" y="32" width="120" height="256" rx="22" fill="#F7F4EE" />
        <rect x="187" y="40" width="38" height="10" rx="5" fill="#13120F" />
        <text x="159" y="80" fontFamily={BODY} fontSize="6.5" fontWeight="600" fill="#13120F" fillOpacity="0.55">
          9:41
        </text>
        <text x="159" y="97" fontFamily={BODY} fontSize="7.2" fill="#13120F" fillOpacity="0.55">
          Good morning, Ada
        </text>
        <text x="159" y="120" fontFamily={DISPLAY} fontSize="19" fontWeight="700" fill="#13120F" letterSpacing="-0.7">
          Your day,
        </text>
        <text x="159" y="140" fontFamily={DISPLAY} fontSize="19" fontWeight="700" fill="#13120F" letterSpacing="-0.7">
          sorted.
        </text>

        <rect x="158" y="152" width="96" height="68" rx="12" fill="#13120F" />
        <text x="168" y="168" fontFamily={BODY} fontSize="5.8" fontWeight="700" fill="#D9FF4A" letterSpacing="0.7">
          HABITS DONE
        </text>
        <text x="168" y="194" fontFamily={DISPLAY} fontSize="20" fontWeight="700" fill="#F7F4EE">
          4 of 5
        </text>
        <rect x="168" y="204" width="76" height="4.5" rx="2.25" fill="#F7F4EE" fillOpacity="0.18" />
        <rect x="168" y="204" width="61" height="4.5" rx="2.25" fill="#D9FF4A" />

        <rect x="158" y="232" width="18" height="18" rx="6" fill="#FF5A36" />
        <path d="M163 241l3 3 5-6" stroke="#13120F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="182" y="235" width="44" height="4.5" rx="2.25" fill="#13120F" fillOpacity="0.75" />
        <rect x="182" y="244" width="28" height="3.5" rx="1.75" fill="#13120F" fillOpacity="0.3" />

        <rect x="158" y="256" width="18" height="18" rx="6" fill="#D9FF4A" />
        <path d="M163 265h8m-4-4v8" stroke="#13120F" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="182" y="259" width="52" height="4.5" rx="2.25" fill="#13120F" fillOpacity="0.75" />
        <rect x="182" y="268" width="32" height="3.5" rx="1.75" fill="#13120F" fillOpacity="0.3" />

        <circle cx="172" cy="287" r="3" fill="#13120F" />
        <circle cx="195" cy="287" r="3" fill="#13120F" fillOpacity="0.2" />
        <circle cx="218" cy="287" r="3" fill="#13120F" fillOpacity="0.2" />
      </g>

      <g transform="rotate(7 368 178)">
        <rect x="308" y="60" width="130" height="248" rx="28" fill="#13120F" fillOpacity="0.16" />
        <rect x="304" y="54" width="130" height="248" rx="28" fill="#13120F" />
        <rect x="311" y="64" width="116" height="228" rx="20" fill="#F7F4EE" />
        <rect x="350" y="72" width="38" height="9" rx="4.5" fill="#13120F" />
        <text x="325" y="100" fontFamily={BODY} fontSize="7" fill="#13120F" fillOpacity="0.55">
          Progress
        </text>
        <text x="325" y="119" fontFamily={DISPLAY} fontSize="15" fontWeight="700" fill="#13120F" letterSpacing="-0.5">
          12 day streak
        </text>
        <circle cx="369" cy="165" r="31" fill="none" stroke="#13120F" strokeOpacity="0.09" strokeWidth="9" />
        <circle
          cx="369"
          cy="165"
          r="31"
          fill="none"
          stroke="#2C46FF"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray="160 195"
          transform="rotate(-90 369 165)"
        />
        <text x="369" y="164" textAnchor="middle" fontFamily={DISPLAY} fontSize="14" fontWeight="700" fill="#13120F">
          82%
        </text>
        <text x="369" y="176" textAnchor="middle" fontFamily={BODY} fontSize="6" fill="#13120F" fillOpacity="0.55">
          weekly goal
        </text>
        <rect x="323" y="212" width="92" height="36" rx="10" fill="#D9FF4A" />
        <text x="333" y="228" fontFamily={BODY} fontSize="6.3" fontWeight="700" fill="#13120F">
          NEXT UP
        </text>
        <text x="333" y="240" fontFamily={BODY} fontSize="8" fontWeight="700" fill="#13120F">
          Evening wind-down →
        </text>
        <rect x="323" y="256" width="42" height="4" rx="2" fill="#13120F" fillOpacity="0.2" />
        <rect x="323" y="264" width="62" height="4" rx="2" fill="#13120F" fillOpacity="0.12" />
        <circle cx="341" cy="282" r="2.8" fill="#13120F" />
        <circle cx="361" cy="282" r="2.8" fill="#13120F" fillOpacity="0.2" />
        <circle cx="381" cy="282" r="2.8" fill="#13120F" fillOpacity="0.2" />
      </g>

      <g>
        <rect x="34" y="68" width="150" height="36" rx="18" fill="#13120F" fillOpacity="0.16" />
        <rect x="32" y="64" width="150" height="36" rx="18" fill="#FFFFFF" />
        <circle cx="52" cy="82" r="10" fill="#FF5A36" />
        <path d="M47 82h10m-4-4 4 4-4 4" stroke="#13120F" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <text x="68" y="79" fontFamily={BODY} fontSize="7" fill="#13120F" fillOpacity="0.55">
          New order
        </text>
        <text x="68" y="91" fontFamily={BODY} fontSize="10" fontWeight="700" fill="#13120F">
          +$84.00
        </text>
      </g>

      <g>
        <rect x="360" y="28" width="134" height="28" rx="14" fill="#13120F" />
        <circle cx="376" cy="42" r="3.5" fill="#D9FF4A" />
        <text x="386" y="45" fontFamily={BODY} fontSize="8.5" fontWeight="600" fill="#F7F4EE">
          iOS + Android
        </text>
      </g>
    </svg>
  );
}

function CarePlanArt() {
  return (
    <svg viewBox="0 0 520 320" role="presentation">
      <circle cx="484" cy="24" r="120" stroke="#FFFFFF" strokeOpacity="0.06" fill="none" />
      <circle cx="20" cy="304" r="90" stroke="#FFFFFF" strokeOpacity="0.06" fill="none" />
      <circle cx="42" cy="40" r="2" fill="#FFFFFF" fillOpacity="0.22" />
      <circle cx="60" cy="40" r="2" fill="#FFFFFF" fillOpacity="0.14" />
      <circle cx="78" cy="40" r="2" fill="#FFFFFF" fillOpacity="0.08" />

      <rect x="58" y="62" width="404" height="212" rx="16" fill="#13120F" fillOpacity="0.5" />
      <rect x="58" y="56" width="404" height="212" rx="16" fill="#1C1B17" stroke="#FFFFFF" strokeOpacity="0.12" />
      <text x="80" y="86" fontFamily={BODY} fontSize="11" fontWeight="600" fill="#F7F4EE">
        yourbusiness.com
      </text>
      <rect x="360" y="68" width="82" height="22" rx="11" fill="#D9FF4A" />
      <circle cx="374" cy="79" r="3.2" fill="#13120F" />
      <text x="383" y="82" fontFamily={BODY} fontSize="7.2" fontWeight="700" fill="#13120F">
        All systems go
      </text>
      <line x1="58" y1="102" x2="462" y2="102" stroke="#FFFFFF" strokeOpacity="0.09" />

      <circle cx="164" cy="168" r="46" fill="none" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="12" />
      <circle
        cx="164"
        cy="168"
        r="46"
        fill="none"
        stroke="#D9FF4A"
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray="228 289"
        transform="rotate(-90 164 168)"
      />
      <text x="164" y="168" textAnchor="middle" fontFamily={DISPLAY} fontSize="19" fontWeight="700" fill="#F7F4EE" letterSpacing="-0.6">
        99.9%
      </text>
      <text x="164" y="183" textAnchor="middle" fontFamily={BODY} fontSize="7.5" fill="#F7F4EE" fillOpacity="0.55">
        Uptime
      </text>
      <text x="164" y="242" textAnchor="middle" fontFamily={BODY} fontSize="8" fill="#F7F4EE" fillOpacity="0.5">
        Every page. Every day.
      </text>

      <g>
        <rect x="244" y="120" width="26" height="26" rx="8" fill="#D9FF4A" fillOpacity="0.14" />
        <path d="M252 133l3 3 7-7" stroke="#D9FF4A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <text x="280" y="130" fontFamily={BODY} fontSize="9" fontWeight="600" fill="#F7F4EE">
          Uptime
        </text>
        <text x="442" y="130" textAnchor="end" fontFamily={BODY} fontSize="8" fontWeight="700" fill="#D9FF4A">
          99.99%
        </text>
        <text x="280" y="142" fontFamily={BODY} fontSize="7" fill="#F7F4EE" fillOpacity="0.45">
          Monitored every 60 seconds
        </text>
        <rect x="280" y="153" width="162" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.1" />
        <rect x="280" y="153" width="158" height="4" rx="2" fill="#D9FF4A" />
      </g>
      <g>
        <rect x="244" y="174" width="26" height="26" rx="8" fill="#2C46FF" fillOpacity="0.28" />
        <path d="M252 184h10v9l-4-2-6 3z" stroke="#DCE4FF" strokeWidth="1.6" strokeLinejoin="round" fill="none" />
        <text x="280" y="184" fontFamily={BODY} fontSize="9" fontWeight="600" fill="#F7F4EE">
          Backups
        </text>
        <text x="442" y="184" textAnchor="end" fontFamily={BODY} fontSize="8" fontWeight="700" fill="#DCE4FF">
          2 min ago
        </text>
        <text x="280" y="196" fontFamily={BODY} fontSize="7" fill="#F7F4EE" fillOpacity="0.45">
          Daily snapshot, restore tested
        </text>
        <rect x="280" y="207" width="162" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.1" />
        <rect x="280" y="207" width="150" height="4" rx="2" fill="#2C46FF" />
      </g>
      <g>
        <rect x="244" y="228" width="26" height="26" rx="8" fill="#FF5A36" fillOpacity="0.2" />
        <path d="M251 242a6 6 0 1 1 2 4" stroke="#FF8B70" strokeWidth="1.7" strokeLinecap="round" fill="none" />
        <text x="280" y="238" fontFamily={BODY} fontSize="9" fontWeight="600" fill="#F7F4EE">
          Speed
        </text>
        <text x="442" y="238" textAnchor="end" fontFamily={BODY} fontSize="8" fontWeight="700" fill="#FF8B70">
          98 / 100
        </text>
        <text x="280" y="250" fontFamily={BODY} fontSize="7" fill="#F7F4EE" fillOpacity="0.45">
          Core Web Vitals in the green
        </text>
        <rect x="280" y="259" width="162" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.1" />
        <rect x="280" y="259" width="155" height="4" rx="2" fill="#FF5A36" />
      </g>

      <g transform="rotate(2 432 62)">
        <rect x="370" y="34" width="134" height="64" rx="12" fill="#000000" fillOpacity="0.25" />
        <rect x="366" y="28" width="134" height="64" rx="12" fill="#F7F4EE" />
        <text x="380" y="46" fontFamily={BODY} fontSize="6.5" fontWeight="700" fill="#13120F" fillOpacity="0.55" letterSpacing="0.8">
          ENQUIRIES
        </text>
        <text x="380" y="61" fontFamily={DISPLAY} fontSize="12" fontWeight="700" fill="#13120F">
          ↑ 18% this month
        </text>
        <path d="M380 79c12-4 18 3 28 0s16-10 26-7 14-1 32-6" stroke="#FF5A36" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <circle cx="466" cy="66" r="3" fill="#FF5A36" />
      </g>

      <g>
        <rect x="32" y="236" width="132" height="32" rx="16" fill="#13120F" fillOpacity="0.5" />
        <rect x="30" y="232" width="132" height="32" rx="16" fill="#2A2923" stroke="#FFFFFF" strokeOpacity="0.12" />
        <circle cx="48" cy="248" r="4" fill="#D9FF4A" />
        <text x="60" y="251.5" fontFamily={BODY} fontSize="8.2" fontWeight="600" fill="#F7F4EE">
          Next report: 09:00
        </text>
      </g>
    </svg>
  );
}

export function ProductVisual({ id, className = '' }: ProductVisualProps) {
  const ready = getReadyMade(id);
  const artId = ready ? READY_MADE_ART[ready.category] : id;

  return (
    <div className={`product-visual product-visual-${id} ${className}`.trim()} aria-hidden="true">
      {artId === 'launch-site' && <LaunchSiteArt readyMade={Boolean(ready)} />}
      {artId === 'storefront' && <StorefrontArt />}
      {artId === 'web-app' && <WebAppArt />}
      {artId === 'mobile-app' && <MobileAppArt />}
      {artId === 'care-plan' && <CarePlanArt />}
    </div>
  );
}
