"use client";

export default function VidyatejLoading({ className, text }: { className?: string; text?: string }) {
  return (
    <div className={`mt-12 text-center ${className}`}>
      <svg
        className="pencil"
        viewBox="0 0 200 200"
        width="200px"
        height="200px"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id="pencil-eraser">
            <rect height="30" width="30" ry="5" rx="5"></rect>
          </clipPath>
        </defs>
        <circle
          className="pencil__stroke"
          r="70"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="439.82 439.82"
          strokeDashoffset="439.82"
          strokeLinecap="round"
          transform="rotate(-113,100,100)"
        ></circle>
        <g className="pencil__rotate" transform="translate(100,100)">
          <g fill="none">
            <circle
              className="pencil__body1"
              r="64"
              stroke="hsl(223, 90%, 60%)"
              strokeWidth="30"
              strokeDasharray="402.12 402.12"
              strokeDashoffset="402"
              transform="rotate(-90)"
            ></circle>
            <circle
              className="pencil__body2"
              r="74"
              stroke="hsl(223, 90%, 80%)"
              strokeWidth="10"
              strokeDasharray="464.96 464.96"
              strokeDashoffset="465"
              transform="rotate(-90)"
            ></circle>
            <circle
              className="pencil__body3"
              r="54"
              stroke="hsl(223, 90%, 40%)"
              strokeWidth="10"
              strokeDasharray="339.29 339.29"
              strokeDashoffset="339"
              transform="rotate(-90)"
            ></circle>
          </g>
          <g className="pencil__eraser" transform="rotate(-90) translate(49,0)">
            <g className="pencil__eraser-skew">
              <rect
                height="30"
                width="30"
                ry="5"
                rx="5"
                fill="hsl(23, 90%, 70%)"
              ></rect>
              <rect
                clipPath="url(#pencil-eraser)"
                height="30"
                width="5"
                fill="hsl(23, 90%, 60%)"
              ></rect>
              <rect height="20" width="30" fill="hsl(223, 10%, 90%)"></rect>
              <rect height="20" width="15" fill="hsl(223, 10%, 70%)"></rect>
              <rect height="20" width="5" fill="hsl(223, 10%, 80%)"></rect>
              <rect
                height="2"
                width="30"
                y="6"
                fill="hsla(223, 10%, 10%, 0.2)"
              ></rect>
              <rect
                height="2"
                width="30"
                y="13"
                fill="hsla(223, 10%, 10%, 0.2)"
              ></rect>
            </g>
          </g>
          <g
            className="pencil__point"
            transform="rotate(-90) translate(49,-30)"
          >
            <polygon
              points="15 0, 30 30, 0 30"
              fill="hsl(33, 90%, 70%)"
            ></polygon>
            <polygon
              points="15 0, 6 30, 0 30"
              fill="hsl(33, 90%, 50%)"
            ></polygon>
            <polygon
              points="15 0, 30 30, 24 30"
              fill="hsl(223, 10%, 10%)"
            ></polygon>
          </g>
        </g>
      </svg>
      {text && <p className="text-lg text-text-secondary mt-4">{text}</p>}
    </div>
  );
}
