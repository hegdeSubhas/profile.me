import React from 'react';

export default function AvatarIllustration({ size = 160 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="avatar-svg"
      aria-hidden="true"
    >
      {/* Background Circle */}
      <circle cx="100" cy="100" r="96" fill="#F8F9FA" />

      {/* Shirt / Shoulders */}
      <path
        d="M38 185C38 152 64 126 96 126H104C136 126 162 152 162 185V200H38V185Z"
        fill="#A855F7"
      />
      {/* Shirt Neck Cutout */}
      <path
        d="M80 126C80 137 89 146 100 146C111 146 120 137 120 126"
        fill="#FBBF94"
      />

      {/* Neck */}
      <rect x="88" y="105" width="24" height="26" rx="6" fill="#FBBF94" />

      {/* Head / Face */}
      <ellipse cx="100" cy="85" rx="36" ry="42" fill="#FFC9A2" />

      {/* Ears */}
      <circle cx="63" cy="86" r="8" fill="#FFC9A2" />
      <circle cx="137" cy="86" r="8" fill="#FFC9A2" />

      {/* Eyes */}
      <ellipse cx="86" cy="83" rx="4.5" ry="5.5" fill="#1F2937" />
      <ellipse cx="114" cy="83" rx="4.5" ry="5.5" fill="#1F2937" />
      {/* Eye Sparkles */}
      <circle cx="85" cy="81" r="1.5" fill="#FFFFFF" />
      <circle cx="113" cy="81" r="1.5" fill="#FFFFFF" />

      {/* Eyebrows */}
      <path
        d="M79 73C83 71 89 71 93 73"
        stroke="#1F2937"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M107 73C111 71 117 71 121 73"
        stroke="#1F2937"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Smile */}
      <path
        d="M93 99C97 103 103 103 107 99"
        stroke="#1F2937"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Cheeks */}
      <circle cx="75" cy="91" r="6" fill="#FFA585" opacity="0.6" />
      <circle cx="125" cy="91" r="6" fill="#FFA585" opacity="0.6" />

      {/* Hair - spiky modern developer cut */}
      <path
        d="M62 76C62 50 78 35 100 35C118 35 138 50 138 76C138 80 135 84 135 84C135 84 133 66 128 62C123 58 116 63 110 57C104 51 98 52 92 57C86 62 81 59 76 63C71 67 65 84 65 84C65 84 62 80 62 76Z"
        fill="#262626"
      />
      {/* Hair top spike tuft */}
      <path
        d="M96 36C96 28 106 24 112 28C110 32 108 35 105 38"
        fill="#262626"
      />
    </svg>
  );
}
