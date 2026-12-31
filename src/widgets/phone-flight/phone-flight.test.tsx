import { render } from '@testing-library/react';
import { PhoneFlight } from '.';
import { type Box, DEVICE, endClip, endPose, fullClip, startClip, startPose } from './lib';

/** Де опиниться точка корпусу після scale навколо центру і зсуву. */
const project = (pose: ReturnType<typeof startPose>, x: number, y: number) => ({
  left: pose.x + DEVICE.width / 2 + (x - DEVICE.width / 2) * pose.scale,
  top: pose.y + DEVICE.height / 2 + (y - DEVICE.height / 2) * pose.scale,
});

describe('phone flight geometry', () => {
  const phone: Box = { left: 73, top: 600, width: DEVICE.width * 0.8, height: 360 };
  const shot: Box = { left: 41, top: 1970, width: 142, height: 280.5 };

  it('starts exactly over the hero phone', () => {
    const pose = startPose(phone);
    expect(pose.scale).toBeCloseTo(0.8);
    const corner = project(pose, 0, 0);
    expect(corner.left).toBeCloseTo(73);
    expect(corner.top).toBeCloseTo(600);
  });

  it('lands with the app screen exactly over the Vinblick shot', () => {
    const pose = endPose(shot);
    const corner = project(pose, DEVICE.bezel, DEVICE.bezel + DEVICE.statusBar);
    expect(pose.scale).toBeCloseTo(0.5);
    expect(corner.left).toBeCloseTo(41);
    expect(corner.top).toBeCloseTo(1970);
    expect(endClip(shot, 23)).toBe('inset(56px 10px 11px 10px round 46px 46px 46px 46px)');
  });

  it('is cut by the bottom of the hero stage only when it does not fit', () => {
    expect(startClip({ ...phone, width: DEVICE.width }, 600 + 600, 54)).toBe('inset(-1px -1px 28px -1px round 54px 54px 0px 0px)');
    expect(startClip({ ...phone, width: DEVICE.width }, 600 + 700, 54)).toBe(fullClip(54));
  });
});

describe('PhoneFlight', () => {
  it('stays a hidden decoration with reduced motion', () => {
    const { container } = render(<PhoneFlight />);
    const layer = container.querySelector('[data-phone-flight]')!;
    expect(layer).toHaveAttribute('aria-hidden', 'true');
    expect(layer.firstElementChild).toHaveClass('invisible');
    expect(container.querySelector('img')).toHaveAttribute('alt', '');
  });
});
