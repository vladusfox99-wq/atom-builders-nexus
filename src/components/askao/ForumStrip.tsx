import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./forum-strip.css";

const ForumStrip = () => (
  <aside className="askao-forum-strip" aria-label="Итоги III Финансово-промышленного форума" lang="ru">
    <div className="container askao-forum-strip__inner">
      <div className="askao-forum-strip__date">
        <time dateTime="2026-11-25">25 ноября 2026</time>
        <span className="askao-forum-strip__place">Москва · НИУ МГСУ</span>
      </div>
      <div className="askao-forum-strip__title">
        <h2>Итоги III Финансово-промышленного форума</h2>
        <p>В сфере строительства</p>
      </div>
      <Link
        className="askao-forum-strip__link"
        to="/news/itogi-finansovo-promyshlennogo-foruma-2026"
      >
        Читать итоги <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </div>
  </aside>
);

export default ForumStrip;
