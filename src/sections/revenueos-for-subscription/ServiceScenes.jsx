"use client";

import {
  ArrowUp,
  Check,
  Cloud,
  Database,
  Globe,
  Megaphone,
  MousePointer2,
  Paintbrush,
  PanelTop,
  Server,
  ShoppingBag,
  ShieldCheck,
  Type,
} from "lucide-react";
import "./service-scenes.css";

function BrandKit({ ar }) {
  return (
    <>
      <span className="sheet">
        <span className="sheet-heading">
          <Paintbrush />
          {ar ? "دليل الهوية" : "Brand kit"}
          <span className="pill">PENCIL</span>
        </span>
        <span className="kit-preview">
          <span className="brand-symbol" />
          <span className="kit-type">
            <strong>Aa</strong>Inter
          </span>
        </span>
        <span className="swatches" dir="ltr">
          {["#071633", "#2057FF", "#6196FF", "#C9DEFF", "#F0F5FF"].map(
            (color) => (
              <i key={color} style={{ background: color }} />
            ),
          )}
        </span>
      </span>
      <span className="sheet strip">
        <Type />
        {ar ? "الخطوط والألوان" : "Type & color"}
        <b dir="ltr">#2057FF</b>
      </span>
      <span className="sheet strip small">
        <Check />
        {ar ? "الهوية جاهزة" : "Brand assets ready"}
      </span>
    </>
  );
}

function Campaign({ ar }) {
  return (
    <>
      <span className="sheet">
        <span className="sheet-heading">
          <Megaphone />
          {ar ? "حملة تسويقية" : "Campaign builder"}
        </span>
        <span className="brief">
          <span>{ar ? "إطلاق متجر إلكتروني" : "Launch an online store"}</span>
          <ArrowUp />
        </span>
      </span>
      <span className="sheet journey">
        <b>{ar ? "مسار العميل" : "Customer journey"}</b>
        <span>
          <MousePointer2 />
          {ar ? "إعلان" : "Ad click"}
        </span>
        <span>
          <PanelTop />
          {ar ? "المنتج" : "Product"}
        </span>
        <span>
          <ShoppingBag />
          {ar ? "الدفع" : "Checkout"}
        </span>
      </span>
      <span className="sheet strip">
        <ShoppingBag />
        {ar ? "طلب جديد" : "New order"}
        <span className="pill success">{ar ? "مدفوع" : "Paid"}</span>
      </span>
    </>
  );
}

function Hosting({ ar }) {
  return (
    <>
      <span className="sheet">
        <span className="sheet-heading">
          <Cloud />
          {ar ? "النشر السحابي" : "Cloud deployment"}
          <span className="pill success">{ar ? "متصل" : "Online"}</span>
        </span>
        <span className="cloud-row">
          <Server />
          {ar ? "خادم التطبيق" : "App server"}
          <Check />
        </span>
        <span className="deploy-meter">
          <i />
        </span>
        <span className="cloud-row">
          <Database />
          {ar ? "قاعدة البيانات" : "Database"}
          <Check />
        </span>
        <span className="deploy-meter">
          <i />
        </span>
        <span className="cloud-row">
          <Globe />
          dipencil.com
          <ShieldCheck />
        </span>
      </span>
      <span className="cloud-chips">
        <span className="sheet strip">
          <ShieldCheck />
          SSL
        </span>
        <span className="sheet strip">
          <Database />
          {ar ? "نسخ احتياطي" : "Backups"}
        </span>
      </span>
    </>
  );
}

export const serviceScenes = {
  brand: BrandKit,
  campaign: Campaign,
  hosting: Hosting,
};
