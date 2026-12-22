import type { SVGProps } from "react";

import type {
  CategorySlug,
} from "@/types/category";

interface FoodIllustrationProps
  extends SVGProps<SVGSVGElement> {
  category: CategorySlug;
}

/* ========================================
   BIRYANI
======================================== */

function Biryani() {
  return (
    <g className="biryani-illustration">

      {/* BOWL */}

      <g className="biryani-bowl">
        <path
          d="
            M34 125
            Q110 158 186 125
            L169 165
            Q110 198 51 165
            Z
          "
        />

        <ellipse
          cx="110"
          cy="125"
          rx="76"
          ry="20"
        />

        <path d="M62 157Q110 177 158 157" />
        <path d="M76 185H144" />
      </g>

      {/* RICE */}

      <g className="biryani-rice">
        <path
          d="
            M40 117
            Q36 92 58 91
            Q60 70 83 79
            Q100 53 119 78
            Q143 62 154 87
            Q180 82 180 117
          "
        />

        <g strokeWidth="2">
          <path d="M53 108L63 104" />
          <path d="M70 91L79 96" />
          <path d="M87 112L97 106" />
          <path d="M103 87L112 82" />
          <path d="M121 105L132 110" />
          <path d="M143 92L152 97" />
          <path d="M157 113L167 107" />
          <path d="M76 120L85 116" />
          <path d="M107 119L116 114" />
          <path d="M139 120L148 115" />
        </g>
      </g>

      {/* GARNISH */}

      <g className="biryani-garnish-left">
        <path
          d="
            M83 77
            Q75 59 58 66
            Q66 80 83 77
          "
        />
      </g>

      <g className="biryani-garnish-right">
        <path
          d="
            M123 78
            Q136 59 150 68
            Q141 81 123 78
          "
        />
      </g>

      {/* STEAM */}

      <g className="biryani-steam">
        <path d="M83 49Q66 34 83 20Q96 8 83 0" />

        <path d="M110 44Q93 29 110 15Q123 3 110 -5" />

        <path d="M137 49Q120 34 137 20Q150 8 137 0" />
      </g>

    </g>
  );
}

/* ========================================
   NORTH INDIAN THALI
======================================== */

function NorthIndian() {
  return (
    <g className="thali-illustration">

      {/* MAIN PLATE */}

      <g className="thali-plate">
        <ellipse cx="110" cy="111" rx="91" ry="75" />
        <ellipse cx="110" cy="111" rx="82" ry="66" />
      </g>

      {/* CURRY */}

      <g className="thali-curry">
        <circle cx="72" cy="85" r="29" />
        <circle cx="72" cy="85" r="22" />

        <path d="M56 78L67 70L78 80L68 91Z" />
        <path d="M77 91L87 84L91 96L80 103Z" />
        <path d="M59 97L65 101" />
      </g>

      {/* DAL */}

      <g className="thali-dal">
        <circle cx="139" cy="73" r="24" />
        <circle cx="139" cy="73" r="17" />

        <path d="M126 70Q140 61 151 73" />
        <path d="M130 81Q140 75 149 82" />
      </g>

      {/* SIDE DISH */}

      <g className="thali-side">
        <circle cx="159" cy="127" r="24" />
        <circle cx="159" cy="127" r="17" />

        <path d="M147 119L156 129L166 118" />
        <path d="M150 137L166 132" />
      </g>

      {/* ROTI */}

      <g className="thali-roti">
        <path
          d="
            M47 137
            Q38 117 59 112
            Q82 101 106 117
            Q130 130 115 151
            Q98 171 71 161
            Q53 158 47 137
            Z
          "
        />

        <path d="M52 141Q76 156 108 143" />
        <path d="M68 122L76 126" />
        <path d="M89 132L96 128" />
        <path d="M60 140L67 143" />
      </g>

      {/* SALAD */}

      <g className="thali-salad">
        <ellipse cx="118" cy="163" rx="11" ry="7" />
        <ellipse cx="130" cy="154" rx="11" ry="7" />

        <path
          d="
            M108 105
            Q122 94 134 107
            Q120 105 110 116
            Z
          "
        />
      </g>

    </g>
  );
}

/* ========================================
   ASIAN NOODLES
======================================== */

function Asian() {
  return (
    <g className="asian-illustration">

      {/* BOWL */}

      <g className="asian-bowl">
        <path
          d="
            M29 123
            Q110 157 191 123
            L169 171
            Q110 203 51 171
            Z
          "
        />

        <ellipse
          cx="110"
          cy="123"
          rx="81"
          ry="23"
        />

        <path d="M66 165Q110 183 154 165" />
        <path d="M80 192H140" />
      </g>

      {/* NOODLES REMAINING INSIDE BOWL */}

      <g className="asian-base-noodles">
        <path
          d="
            M49 127
            C80 141 91 107 67 94
            S103 65 117 91
            S143 137 165 116
          "
        />

        <path
          d="
            M72 127
            C88 143 110 108 124 123
            S156 143 173 124
          "
        />
      </g>

      {/* LIFTED NOODLES */}

      <g className="asian-lifted-noodles">
        <path
          d="
            M43 115
            C10 77 74 71 71 102
            S112 134 109 95
            S153 66 150 103
            S184 128 177 105
          "
        />

        <path
          d="
            M55 104
            C47 78 91 77 93 104
            S130 135 135 110
            S167 79 179 102
          "
        />
      </g>

      {/* HANGING NOODLES */}

      <g className="asian-hanging-noodles">
        <path
          d="
            M82 67
            C60 91 98 99 80 128
          "
        />

        <path
          d="
            M105 62
            C125 84 90 103 110 132
          "
        />

        <path
          d="
            M132 66
            C151 87 119 108 140 128
          "
        />
      </g>

      {/* CHOPSTICKS */}

      <g className="asian-chopsticks">
        <path d="M103 95L174 5" />
        <path d="M109 100L184 13" />
        <path d="M103 95L109 100" />
        <path d="M174 5L184 13" />
      </g>

      {/* VEGETABLES */}

      <g className="asian-vegetables">
        <path d="M49 88L61 77L70 86" />
        <path d="M145 80L155 67L165 78" />
        <path d="M84 76L91 65L102 76" />
      </g>

      {/* STEAM */}

      <g className="asian-steam">
        <path d="M65 57Q50 42 65 27" />
        <path d="M94 49Q79 34 94 19" />
      </g>

    </g>
  );
}

/* ========================================
   BURGER
======================================== */

function Burger() {
  return (
    <g className="burger-illustration">

      {/* TOP BUN */}

      <g className="burger-layer burger-top-bun">
        <path
          d="
            M31 83
            Q36 29 110 26
            Q184 29 189 83
            Z
          "
        />

        {/* Sesame seeds */}

        <g strokeWidth="2.4">
          <path d="M61 57L69 53" />
          <path d="M88 42L94 48" />
          <path d="M116 41L123 37" />
          <path d="M143 51L149 56" />
          <path d="M166 66L173 63" />
          <path d="M105 66L113 62" />
          <path d="M76 71L82 67" />
        </g>
      </g>

      {/* LETTUCE */}

      <g className="burger-layer burger-lettuce">
        <path
          d="
            M31 91
            Q44 81 57 94
            Q69 104 83 91
            Q96 80 110 94
            Q124 104 138 91
            Q152 80 165 94
            Q178 103 189 91
          "
        />
      </g>

      {/* TOMATO */}

      <g className="burger-layer burger-tomato">
        <path
          d="
            M34 102
            H186
            Q192 109 186 116
            H34
            Q28 109 34 102
            Z
          "
        />
      </g>

      {/* CHEESE */}

      <g className="burger-layer burger-cheese">
        <path
          d="
            M32 120
            H188
            L170 132
            L143 121
            L111 142
            L78 121
            L49 132
            Z
          "
        />
      </g>

      {/* PATTY */}

      <g className="burger-layer burger-patty">
        <path
          d="
            M38 133
            Q25 137 29 148
            Q31 155 42 155
            H178
            Q191 155 191 145
            Q191 136 180 133
          "
        />
      </g>

      {/* BOTTOM BUN */}

      <g className="burger-layer burger-bottom-bun">
        <path
          d="
            M30 164
            H190
            Q185 191 161 194
            H59
            Q35 191 30 164
            Z
          "
        />

        <path d="M55 180Q110 189 165 180" />
      </g>

    </g>
  );
}

/* ========================================
   ROLLS AND WRAPS
======================================== */

function Wrap() {
  return (
    <g className="wrap-illustration">

      {/* OUTER WRAP */}

      <g className="wrap-shell">
        <path
          d="
            M53 71
            L122 28
            Q151 15 177 42
            Q189 57 178 78
            L105 186
            Q91 202 71 188
            L38 163
            Q25 152 33 135
            Z
          "
        />

        <path
          d="
            M53 71
            Q88 99 124 82
            L178 48
          "
        />

        <path d="M43 109L130 148" />
        <path d="M35 131L117 167" />
        <path d="M56 173L145 68" />

        <g strokeWidth="2">
          <path d="M65 101L75 106" />
          <path d="M94 115L103 119" />
          <path d="M53 143L62 147" />
          <path d="M79 157L88 161" />
          <path d="M113 92L121 87" />
        </g>
      </g>

      {/* VEGETABLE FILLING */}

      <g className="wrap-filling">
        <path
          d="
            M53 71
            Q37 48 55 40
            Q69 28 83 46
            Q74 20 96 19
            Q113 17 119 36
            Q126 8 148 19
            Q168 20 166 43
          "
        />
      </g>

      {/* PANEER */}

      <g className="wrap-paneer-left">
        <path d="M67 49L83 40L96 52L80 62Z" />
      </g>

      <g className="wrap-paneer-right">
        <path d="M110 43L126 31L140 43L124 55Z" />
      </g>

      {/* LETTUCE */}

      <g className="wrap-lettuce">
        <path
          d="
            M57 62
            Q70 49 81 64
            Q92 75 104 60
            Q117 46 128 60
            Q139 69 153 50
          "
        />
      </g>

    </g>
  );
}

/* ========================================
   MAIN COMPONENT
======================================== */

export default function FoodIllustration({
  category,
  ...props
}: FoodIllustrationProps) {
  return (
    <svg
      viewBox="0 -10 220 220"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <g
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {category === "biryani" && <Biryani />}

        {category === "north-indian" && (
          <NorthIndian />
        )}

        {category === "asian" && <Asian />}

        {category === "burgers" && <Burger />}

        {category === "wraps" && <Wrap />}
      </g>
    </svg>
  );
}