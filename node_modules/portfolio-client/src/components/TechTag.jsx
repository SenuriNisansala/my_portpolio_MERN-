import React from 'react';

const iconMap = {
  'MongoDB': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.5c0 1.5-4 3.5-4 7 0 3.5 2.5 5 4 8 1.5-3 4-4.5 4-8 0-3.5-4-5.5-4-7z" />
      <path d="M8 11.5c1.2 0 2.5-1.4 4-1.4s2.8 1.4 4 1.4" />
    </svg>
  ),
  'Express': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 5h16v14H4z" />
      <path d="M8 7h8v2H8z" />
      <path d="M8 11h8v2H8z" />
      <path d="M8 15h5v2H8z" />
    </svg>
  ),
  'Node.js': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l7 4.1v7.8l-7 4-7-4V6.1L12 2z" />
      <path d="M12 8.5v7" />
    </svg>
  ),
  'React': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="12" rx="6" ry="10" />
      <ellipse cx="12" cy="12" rx="6" ry="10" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="6" ry="10" transform="rotate(-60 12 12)" />
      <circle cx="12" cy="12" r="2.3" />
    </svg>
  ),
  'JavaScript': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 7l-4 5 4 5" />
      <path d="M16 7l4 5-4 5" />
    </svg>
  ),
  'HTML & CSS': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 7l-2 10h12l-2-10" />
      <path d="M10 12l-2 2 2 2" />
      <path d="M14 12l2 2-2 2" />
    </svg>
  ),
};

export default function TechTag({ tech }) {
  const icon = iconMap[tech];
  return (
    <span className={`tag ${icon ? 'tag-with-icon' : ''}`}>
      {icon && (
        <span className="tag-icon" aria-hidden="true">
          {icon}
        </span>
      )}
      {tech}
    </span>
  );
}
