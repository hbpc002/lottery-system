import React from 'react';
import QRCode from 'qrcode.react';

interface QrPanelProps {
  value?: string;
  size?: number;
  bgColor?: string;
  fgColor?: string;
}

export const QrPanel: React.FC<QrPanelProps> = ({
  value = window.location.origin + '/participate',
  size = 200,
  bgColor = '#FFFFFF',
  fgColor = '#000000'
}) => {
  return (
    <div className="qr-panel">
      <div className="qr-container">
        <QRCode
          value={value}
          size={size}
          bgColor={bgColor}
          fgColor={fgColor}
          level="H"
        />
      </div>
      <p className="qr-text">扫码参与抽奖</p>
    </div>
  );
};