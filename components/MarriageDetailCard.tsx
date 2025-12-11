import React from 'react';
import { MARRIAGE_DATA } from '../constants';
import DetailRow from './DetailRow';

interface MarriageDetailCardProps {
  onDownloadClick?: () => void;
}

const MarriageDetailCard: React.FC<MarriageDetailCardProps> = ({ onDownloadClick }) => {
  return (
    <div className="w-full max-w-5xl mx-auto my-6 bg-white rounded shadow-sm border border-gray-300">
      
      {/* Card Header */}
      <div className="bg-[#f5f5f5] px-4 py-3 border-b border-gray-300">
        <h3 className="text-gray-700 text-sm font-normal">Cek Nomor Perforasi</h3>
      </div>

      {/* Card Body */}
      <div className="p-4 md:p-6">
        
        {/* Green Alert Box */}
        <div className="bg-[#5cb85c] text-white rounded p-4 mb-6 text-center shadow-sm">
          <h2 className="text-lg md:text-xl font-bold">Nomor Perforasi : {MARRIAGE_DATA.nomorPerforasi}</h2>
        </div>

        {/* Data Table */}
        <div className="border border-gray-200 rounded">
            <DetailRow label="Nomor Porporasi" value={MARRIAGE_DATA.nomorPerforasi} />
            <DetailRow label="Nomor Akta" value={MARRIAGE_DATA.nomorAkta} isEven />
            <DetailRow label="Provinsi" value={MARRIAGE_DATA.provinsi} />
            <DetailRow label="Kabupaten/Kota" value={MARRIAGE_DATA.kabupaten} isEven />
            <DetailRow label="Kecamatan" value={MARRIAGE_DATA.kecamatan} />
            <DetailRow label="Nama Suami" value={MARRIAGE_DATA.namaSuami} isEven />
            <DetailRow label="NIK Suami" value={MARRIAGE_DATA.nikSuami} />
            <DetailRow label="Nama Istri" value={MARRIAGE_DATA.namaIstri} isEven />
            <DetailRow label="NIK Istri" value={MARRIAGE_DATA.nikIstri} />
            <DetailRow label="Di Luar atau Di KUA" value="Di Luar KUA" isEven />
            
            {/* Divider for Dates */}
            <div className="bg-gray-100 p-2 text-xs font-bold text-gray-500 border-b border-gray-200">
                Tanggal Akad
            </div>

            <DetailRow label="Masehi" value={MARRIAGE_DATA.tanggalMasehi} />
            <DetailRow label="Hijriah" value={MARRIAGE_DATA.tanggalHijriah} isEven />
            <DetailRow label="Jam Akad" value="" />
            <DetailRow label="Alamat Lokasi Akad Nikah" value={MARRIAGE_DATA.lokasiAkad} isEven />
            <DetailRow label="Wali Nikah" value={`${MARRIAGE_DATA.wali} (Nasab)`} />
        </div>

        {/* Action Button */}
        <div className="mt-8 flex justify-center">
            <button 
                onClick={onDownloadClick}
                className="bg-[#5bc0de] hover:bg-[#46b8da] text-white font-normal py-2 px-4 rounded shadow text-sm transition-colors duration-200"
            >
                Download Kartu Nikah Digital
            </button>
        </div>

      </div>
    </div>
  );
};

export default MarriageDetailCard;