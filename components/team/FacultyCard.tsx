"use client";

import { Mail } from "lucide-react";

interface FacultyCardProps {
  name: string;
  role: string;
  email: string;
}

export function FacultyCard({ name, role, email }: FacultyCardProps) {
  return (
    <div className="fac-card">
      <div className="fac-accent" />
      <div className="fac-glow" />

      <span className="fac-badge">{role}</span>
      <h3 className="fac-name">{name}</h3>

      <a href={`mailto:${email}`} className="fac-email">
        <Mail size={13} />
        {email}
      </a>

      <style jsx>{`
        .fac-card {
          position: relative;
          height: 420px;
          border-radius: 16px;
          background: rgba(15,23,42,0.75);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(56,189,248,0.15);
          padding: 24px 20px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          overflow: hidden;
          text-align: center;
          gap: 10px;
          box-shadow: 0 0 0 1px rgba(255,255,255,0.04) inset,
                      0 8px 32px rgba(0,0,0,0.4);
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .fac-card:hover {
          border-color: rgba(56,189,248,0.35);
          box-shadow: 0 0 0 1px rgba(255,255,255,0.06) inset,
                      0 8px 40px rgba(0,0,0,0.5),
                      0 0 24px rgba(56,189,248,0.08);
        }

        .fac-accent {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, #818cf8, #38bdf8, #818cf8);
          border-radius: 16px 16px 0 0;
        }

        .fac-glow {
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 180px; height: 180px;
          background: radial-gradient(circle, rgba(129,140,248,0.07) 0%, transparent 70%);
          pointer-events: none;
        }

        .fac-badge {
          display: inline-block;
          padding: 3px 12px;
          background: rgba(129,140,248,0.12);
          border: 1px solid rgba(129,140,248,0.3);
          color: #818cf8;
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          border-radius: 9999px;
        }

        .fac-name {
          font-size: 1.2rem;
          font-weight: 700;
          line-height: 1.3;
          color: #f1f5f9;
        }

        .fac-email {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 0.8rem;
          color: rgba(255,255,255,0.5);
          text-decoration: none;
          transition: color 0.2s ease;
          position: relative;
          z-index: 1;
        }

        .fac-email:hover {
          color: #38bdf8;
        }
      `}</style>
    </div>
  );
}
