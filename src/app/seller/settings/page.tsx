"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Input, { Select, Textarea } from "@/components/ui/Input";
import { provinces } from "@/data/provinces";
import { useApp } from "@/lib/store";
import {
  isValidMobile,
  isValidPostalCode,
  MESSAGES,
  normalizeDigits,
  validateBoothName,
} from "@/lib/validation";

export default function SellerSettingsPage() {
  const { booth, saveBooth } = useApp();
  const [name, setName] = useState(booth?.name ?? "");
  const [province, setProvince] = useState(booth?.province ?? "");
  const [city, setCity] = useState(booth?.city ?? "");
  const [postalAddress, setPostalAddress] = useState(booth?.postalAddress ?? "");
  const [postalCode, setPostalCode] = useState(booth?.postalCode ?? "");
  const [phone, setPhone] = useState(booth?.phone ?? "");
  const [instagram, setInstagram] = useState(booth?.instagram ?? "");
  const [whatsapp, setWhatsapp] = useState(booth?.whatsapp ?? "");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<string | null>(null);

  if (!booth) return null;

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-extrabold sm:text-2xl">تنظیمات غرفه</h1>
      <form
        className="flex flex-col gap-4 rounded-2xl bg-bg p-5 shadow-md"
        onSubmit={(event) => {
          event.preventDefault();
          const nextErrors: Record<string, string> = {};
          const nameError = validateBoothName(name);
          if (nameError) nextErrors.name = nameError;
          if (!province) nextErrors.province = MESSAGES.required;
          if (!city.trim()) nextErrors.city = MESSAGES.required;
          if (!postalAddress.trim()) nextErrors.postalAddress = MESSAGES.required;
          if (!isValidPostalCode(postalCode)) nextErrors.postalCode = MESSAGES.invalidPostalCode;
          if (!isValidMobile(phone)) nextErrors.phone = MESSAGES.invalidMobile;
          setErrors(nextErrors);
          setMessage(null);
          if (Object.keys(nextErrors).length > 0) return;

          saveBooth({
            ...booth,
            name: name.trim(),
            province,
            city: city.trim(),
            postalAddress: postalAddress.trim(),
            postalCode: normalizeDigits(postalCode).trim(),
            phone: normalizeDigits(phone).trim(),
            instagram: instagram.trim() || undefined,
            whatsapp: normalizeDigits(whatsapp).trim() || undefined,
          });
          setMessage("اطلاعات غرفه ذخیره شد");
        }}
      >
        <Input
          label="نام غرفه"
          name="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          error={errors.name}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Select
            label="استان"
            name="province"
            placeholder="انتخاب استان"
            options={provinces.map((item) => ({ value: item, label: item }))}
            value={province}
            onChange={(event) => setProvince(event.target.value)}
            error={errors.province}
          />
          <Input
            label="شهر"
            name="city"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            error={errors.city}
          />
        </div>

        <Textarea
          label="آدرس پستی"
          name="postalAddress"
          value={postalAddress}
          onChange={(event) => setPostalAddress(event.target.value)}
          error={errors.postalAddress}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="کد پستی"
            name="postalCode"
            dir="ltr"
            inputMode="numeric"
            maxLength={10}
            value={postalCode}
            onChange={(event) => setPostalCode(event.target.value)}
            error={errors.postalCode}
          />
          <Input
            label="شماره تماس"
            name="phone"
            dir="ltr"
            inputMode="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            error={errors.phone}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="اینستاگرام (اختیاری)"
            name="instagram"
            dir="ltr"
            value={instagram}
            onChange={(event) => setInstagram(event.target.value)}
          />
          <Input
            label="واتساپ (اختیاری)"
            name="whatsapp"
            dir="ltr"
            inputMode="tel"
            value={whatsapp}
            onChange={(event) => setWhatsapp(event.target.value)}
          />
        </div>

        {message ? (
          <p role="status" className="rounded-xl bg-accent/25 px-3 py-2 text-sm font-medium">
            {message}
          </p>
        ) : null}

        <Button type="submit" className="w-full sm:w-auto">
          ذخیره‌ی اطلاعات غرفه
        </Button>
      </form>
    </div>
  );
}
