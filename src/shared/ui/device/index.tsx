import type { ReactNode } from 'react';

interface DeviceProps {
  platform: 'ios' | 'android';
  /** Екран застосунку: картинка 284px завширшки під рядком стану. */
  children: ReactNode;
}

/** Корпус телефона (стилі `.device` у globals.css). Розміри мають збігатися з DEVICE у widgets/phone-flight/lib. */
export function Device({ platform, children }: DeviceProps) {
  return (
    <div className="device" data-platform={platform}>
      <div className="device__screen">
        <span aria-hidden="true" className="device__cutout" />
        <div className="h-full bg-[#F5F6F8] pt-[46px]">{children}</div>
      </div>
    </div>
  );
}
