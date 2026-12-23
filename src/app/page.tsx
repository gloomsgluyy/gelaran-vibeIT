'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { initNavigation } from '@/scripts/navigation';
import { initOpening } from '@/scripts/opening';
import { initCalculator } from '@/scripts/calculator';
import { initPacks } from '@/scripts/packs';
import { initFooter } from '@/scripts/footer';
import { initPageMotion } from '@/scripts/motion-queue';
import { initScenes } from '@/scripts/scenes';

export default function HomePage() {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    initNavigation();
    initOpening();
    initCalculator();
    initPacks();
    initFooter();
    initPageMotion();
    initScenes();
  }, []);

  return (
    <>
<a className="skip" href="#main">Lewati ke konten</a>

<header id="navigation" className="nav" data-8b-section="navigation">
  <a className="nav-logo" href="#opening" aria-label="Gelaran, kembali ke atas"><Image src="/logo-nav.png" alt="Gelaran" width={73} height={64} sizes="73px" priority decoding="async" /></a>
  <nav id="nav-links" className="nav-links" aria-label="Utama" data-lenis-prevent>
    <ul>
      <li><a className="m-link-2" href="#kit">Katalog</a></li>
      <li><a className="m-link-2" href="#packs">Paket</a></li>
      <li><a className="m-link-2" href="#how">Cara pesan</a></li>
      <li><a className="m-link-2" href="#care">Jaminan</a></li>
      <li><a className="m-link-2" href="#visit">Kontak</a></li>
    </ul>
  </nav>
  <div className="nav-end">
    <a className="m-btn nav-cta" href="#hitung"><span className="m-btn__label">Hitung acara</span><span className="m-btn__disc" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" /></svg></span></a>
    <button className="m-round nav-menu" type="button" aria-expanded="false" aria-controls="nav-links" aria-label="Buka menu" data-label-open="Buka menu" data-label-close="Tutup menu"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M4 8h16M4 16h16" /></svg></button>
  </div>
</header>
<main id="main">

<section id="opening" className="op" data-8b-section="opening" aria-labelledby="op-title">
  <div className="op-track"><div className="op-stage">
    <div className="op-window">
      <div className="op-zoom"><div className="op-intro"><div className="op-drift">
        <Image src="/images/hero.jpg" style={{ background: '#262626' }} className="op-photo" alt="Tenda, kursi, dan meja hajatan Gelaran terpasang rapi di lokasi acara" width={1600} height={1200} sizes="(max-width: 760px) 100vw, 55vw" priority decoding="async" />
      </div></div></div>
      <div className="op-shade"></div>
      
    </div>
  </div></div>
  
  <div className="op-screen op-screen--2">
    <div className="op-copy">
      <h1 id="op-title" className="op-statement m-text-6">Kami yang gelar. Anda yang sambut.</h1>
      <p className="op-body">Tenda, kursi, meja, dan sound system untuk hajatan. Setiap barang dicek dan dibersihkan sebelum dikirim, lalu dipasang oleh tim kami di lokasi Anda.</p>
      <a className="m-btn" href="#hitung"><span className="m-btn__label">Hitung kebutuhan</span><span className="m-btn__disc" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" /></svg></span></a>
    </div>
  </div>
</section>
<section id="hitung" className="gl-calc" aria-labelledby="hitung-title">
<h2 id="hitung-title" className="m-text-2">Berapa tenda dan kursi yang Anda butuhkan?</h2>
<p className="m-text-7">Isi data acara. Hasilnya langsung terhitung dan bisa langsung dikirim ke WhatsApp kami.</p>
<div className="gl-grid"><div className="gl-f">
<label>Jenis acara<select id="acara"><option value="pengajian">Pengajian atau syukuran</option><option value="khitanan">Khitanan</option><option value="nikahan">Pernikahan</option><option value="lainnya">Acara lain</option></select></label>
<label>Jumlah tamu<input id="tamu" type="number" min="1" max="2000" defaultValue="100" inputMode="numeric" /></label>
<label>Tanggal mulai acara<input id="tanggal" type="date" /></label>
<label>Lama sewa<select id="hari"><option value="1">1 hari</option><option value="2">2 hari</option><option value="3">3 hari</option><option value="4">4 hari</option></select></label>
<label className="gl-cek"><input id="sound" type="checkbox" />Tambah sound system</label></div>
<div className="gl-out" aria-live="polite"><ul id="rinci"></ul><p className="m-text-7">Perkiraan biaya</p><p className="gl-total m-text-3" id="total"></p><p className="m-text-7">Ongkos antar dan pasang belum termasuk. Harga akhir kami konfirmasi lewat WhatsApp.</p>
<a className="m-btn" id="wa" href="#hitung"><span className="m-btn__label">Kirim ke WhatsApp</span><span className="m-btn__disc" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" /></svg></span></a>
<p className="m-text-7" id="wanote" hidden>Nomor WhatsApp belum diisi (konstanta WA di script).</p></div></div></section>

<section id="kit" className="kit" data-8b-section="kit" aria-labelledby="kit-title" data-index-label="Rak gudang">
  <div className="kit-grid">
    <div className="kit-head">
      <h2 id="kit-title" className="m-text-2" data-8b-motion="rise">Isi gudang kami, disewa per hari.</h2>
      <p className="kit-intro m-text-7">Ratusan barang yang sudah dicek dan siap dikirim. Sewa satu jenis untuk sehari, atau lengkap untuk seluruh rangkaian acara.</p>
      <a className="m-btn" href="#hitung"><span className="m-btn__label">Pesan sekarang</span><span className="m-btn__disc" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" /></svg></span></a>
    </div>
    <ol className="kit-cards">
      <li id="kit-tents" className="kit-card m-surface">
        <div className="kit-card__media"><Image src="/images/kit-tenda.jpg" style={{ background: '#26260c' }} alt="Tenda 4x6 meter lengkap dengan tiang dan terpal" width={1600} height={2400} sizes="(max-width: 760px) 92vw, 35vw" loading="eager" decoding="async" /></div>
        <div className="kit-card__body">
          <h3 className="kit-card__title m-text-4">Tenda</h3>
          <p className="m-text-7">Tenda 4x6 meter, muat sekitar 24 kursi, lengkap dengan tiang dan terpal.</p>
          <p className="kit-card__price m-text-5">Mulai Rp350.000 per hari</p>
        </div>
        <a className="m-round kit-card__go" href="#visit" aria-label="Pesan tenda"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" /></svg></a>
      </li>
      <li id="kit-sleep" className="kit-card m-surface">
        <div className="kit-card__media"><Image src="/images/kit-kursi.jpg" style={{ background: '#c0c08c' }} alt="Deretan kursi plastik dan kursi lipat tertata rapi" width={1600} height={2400} sizes="(max-width: 760px) 92vw, 35vw" loading="eager" decoding="async" /></div>
        <div className="kit-card__body">
          <h3 className="kit-card__title m-text-4">Kursi</h3>
          <p className="m-text-7">Kursi plastik dan kursi lipat, jumlahnya dihitung dari jumlah tamu.</p>
          <p className="kit-card__price m-text-5">Mulai Rp3.000 per hari</p>
        </div>
        <a className="m-round kit-card__go" href="#visit" aria-label="Pesan kursi"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" /></svg></a>
      </li>
      <li id="kit-packs" className="kit-card m-surface">
        <div className="kit-card__media"><Image src="/images/kit-meja.jpg" style={{ background: '#595940' }} alt="Meja panjang dengan taplak rapi untuk prasmanan dan tamu" width={1600} height={2400} sizes="(max-width: 760px) 92vw, 35vw" loading="eager" decoding="async" /></div>
        <div className="kit-card__body">
          <h3 className="kit-card__title m-text-4">Meja</h3>
          <p className="m-text-7">Meja panjang yang muat delapan tamu, cocok untuk prasmanan dan tamu undangan.</p>
          <p className="kit-card__price m-text-5">Mulai Rp15.000 per hari</p>
        </div>
        <a className="m-round kit-card__go" href="#visit" aria-label="Pesan meja"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" /></svg></a>
      </li>
      <li id="kit-cook" className="kit-card m-surface">
        <div className="kit-card__media"><Image src="/images/kit-sound.jpg" style={{ background: '#f3f3f3' }} alt="Perangkat speaker, mikrofon, dan sound system hajatan" width={1600} height={2200} sizes="(max-width: 760px) 92vw, 35vw" loading="eager" decoding="async" /></div>
        <div className="kit-card__body">
          <h3 className="kit-card__title m-text-4">Sound system</h3>
          <p className="m-text-7">Speaker, mikrofon, dan kabel, dites di lokasi sebelum acara dimulai.</p>
          <p className="kit-card__price m-text-5">Mulai Rp500.000 per hari</p>
        </div>
        <a className="m-round kit-card__go" href="#visit" aria-label="Pesan sound system"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" /></svg></a>
      </li>
      <li id="kit-boots" className="kit-card m-surface">
        <div className="kit-card__media"><Image src="/images/kit-karpet.jpg" style={{ background: '#f3f3f3' }} alt="Hamparan karpet dan tikar bersih untuk pengajian dan lesehan" width={1600} height={2400} sizes="(max-width: 760px) 92vw, 35vw" loading="eager" decoding="async" /></div>
        <div className="kit-card__body">
          <h3 className="kit-card__title m-text-4">Karpet</h3>
          <p className="m-text-7">Karpet dan tikar untuk pengajian dan acara lesehan.</p>
          <p className="kit-card__price m-text-5">Mulai Rp25.000 per hari</p>
        </div>
        <a className="m-round kit-card__go" href="#visit" aria-label="Pesan karpet"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" /></svg></a>
      </li>
      <li id="kit-shells" className="kit-card m-surface">
        <div className="kit-card__media"><Image src="/images/kit-prasmanan.jpg" style={{ background: '#402626' }} alt="Peralatan prasmanan lengkap dengan meja saji dan penghangat" width={1600} height={2400} sizes="(max-width: 760px) 92vw, 35vw" loading="eager" decoding="async" /></div>
        <div className="kit-card__body">
          <h3 className="kit-card__title m-text-4">Alat prasmanan</h3>
          <p className="m-text-7">Meja saji, penghangat, dan peralatan makan untuk tamu.</p>
          <p className="kit-card__price m-text-5">Mulai Rp50.000 per hari</p>
        </div>
        <a className="m-round kit-card__go" href="#visit" aria-label="Pesan alat prasmanan"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" /></svg></a>
      </li>
    </ol>
  </div>
</section>

<section id="packs" className="packs" data-8b-section="packs" aria-labelledby="packs-title">
  <div className="packs-head">
    <h2 id="packs-title" className="m-text-2" data-8b-motion="rise">Paket siap pakai, tinggal pilih acaranya.</h2>
    <p className="packs-intro m-text-8">Jumlah barang sudah dihitung sesuai ukuran acara. Ubah angkanya lewat WhatsApp kalau perlu.</p>
    <fieldset className="packs-nights">
      <legend className="m-text-5">Sewa untuk</legend>
      <label className="packs-nights__option"><input type="radio" name="pack-nights" value="1" defaultChecked /><span>1 hari</span></label>
<label className="packs-nights__option"><input type="radio" name="pack-nights" value="2" /><span>2 hari</span></label>
<label className="packs-nights__option"><input type="radio" name="pack-nights" value="3" /><span>3 hari</span></label>
    </fieldset>
  </div>
  <ul className="packs-grid">
    <li className="pack m-surface-2">
      <div className="pack__media"><Image src="/images/pack-syukuran.jpg" style={{ background: '#262626' }} alt="Paket syukuran kecil dengan tenda 4x6 meter, kursi, meja, dan karpet" width={1600} height={1067} sizes="(max-width: 760px) 92vw, 45vw" decoding="async" /></div>
      <div className="pack__body">
        <h3 className="m-text-4">Syukuran kecil</h3>
        <ul className="pack__items">
          <li className="m-badge-2">1 tenda 4x6 m</li>
          <li className="m-badge-2">20 kursi</li>
          <li className="m-badge-2">3 meja</li>
          <li className="m-badge-2">Karpet</li>
          <li className="m-badge-2">Tim pasang dan bongkar</li>
        </ul>
        <div className="pack__foot">
          <p className="pack__price m-text-4"><data value="455000" data-price-1="455000" data-price-2="820000" data-price-3="1140000">Rp 455.000</data></p>
          <a className="m-round" href="#visit" aria-label="Pesan paket syukuran kecil"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" /></svg></a>
        </div>
      </div>
    </li>
    <li className="pack m-surface-2">
      <div className="pack__media"><Image src="/images/pack-pengajian.jpg" style={{ background: '#8c8c8c' }} alt="Paket pengajian dengan 3 tenda, 50 kursi, meja, dan karpet" width={1600} height={1067} sizes="(max-width: 760px) 92vw, 45vw" decoding="async" /></div>
      <div className="pack__body">
        <h3 className="m-text-4">Pengajian</h3>
        <ul className="pack__items">
          <li className="m-badge-2">3 tenda 4x6 m</li>
          <li className="m-badge-2">50 kursi</li>
          <li className="m-badge-2">7 meja</li>
          <li className="m-badge-2">Karpet</li>
          <li className="m-badge-2">Tim pasang dan bongkar</li>
        </ul>
        <div className="pack__foot">
          <p className="pack__price m-text-4"><data value="1305000" data-price-1="1305000" data-price-2="2350000" data-price-3="3260000">Rp 1.305.000</data></p>
          <a className="m-round" href="#visit" aria-label="Pesan paket pengajian"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" /></svg></a>
        </div>
      </div>
    </li>
    <li className="pack m-surface-2">
      <div className="pack__media"><Image src="/images/pack-kitanan.jpg" style={{ background: '#737340' }} alt="Paket khitanan dengan 5 tenda, 105 kursi, meja, dan sound system" width={1600} height={1067} sizes="(max-width: 760px) 92vw, 45vw" decoding="async" /></div>
      <div className="pack__body">
        <h3 className="m-text-4">Khitanan</h3>
        <ul className="pack__items">
          <li className="m-badge-2">5 tenda 4x6 m</li>
          <li className="m-badge-2">105 kursi</li>
          <li className="m-badge-2">13 meja</li>
          <li className="m-badge-2">Sound system</li>
          <li className="m-badge-2">Tim pasang dan bongkar</li>
        </ul>
        <div className="pack__foot">
          <p className="pack__price m-text-4"><data value="2760000" data-price-1="2760000" data-price-2="4970000" data-price-3="6900000">Rp 2.760.000</data></p>
          <a className="m-round" href="#visit" aria-label="Pesan paket khitanan"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" /></svg></a>
        </div>
      </div>
    </li>
    <li className="pack m-surface-2">
      <div className="pack__media"><Image src="/images/pack-pernikahan.jpg" style={{ background: '#d9d9d9' }} alt="Paket pernikahan dengan 10 tenda, 220 kursi, meja, dan sound system" width={1600} height={1067} sizes="(max-width: 760px) 92vw, 45vw" decoding="async" /></div>
      <div className="pack__body">
        <h3 className="m-text-4">Pernikahan</h3>
        <ul className="pack__items">
          <li className="m-badge-2">10 tenda 4x6 m</li>
          <li className="m-badge-2">220 kursi</li>
          <li className="m-badge-2">25 meja</li>
          <li className="m-badge-2">Sound system</li>
          <li className="m-badge-2">Tim pasang dan bongkar</li>
        </ul>
        <div className="pack__foot">
          <p className="pack__price m-text-4"><data value="5035000" data-price-1="5035000" data-price-2="9060000" data-price-3="12590000">Rp 5.035.000</data></p>
          <a className="m-round" href="#visit" aria-label="Pesan paket pernikahan"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" /></svg></a>
        </div>
      </div>
    </li>
  </ul>
</section>

<section id="how" className="how" data-8b-section="how" aria-labelledby="how-title">
  <div className="how-head">
    <h2 id="how-title" className="m-text-2" data-8b-motion="rise">Cara pesan</h2>
    <p className="how-intro m-text-6" data-8b-motion="fill">Empat langkah dari gudang kami ke acara Anda.</p>
  </div>
  <ol className="how-steps">
    <li className="how-step">
      <span className="how-step__num m-text-5" aria-hidden="true">01</span>
      <h3 className="how-step__title m-text-2" data-8b-motion="rise">Pesan</h3>
      <p className="how-step__text m-text-7">Kirim jumlah tamu dan tanggal acara lewat WhatsApp. Kami cek stok dan kabari harga akhir.</p>
    </li>
    <li className="how-step">
      <span className="how-step__num m-text-5" aria-hidden="true">02</span>
      <h3 className="how-step__title m-text-2" data-8b-motion="rise">Konfirmasi</h3>
      <p className="how-step__text m-text-7">Kami hitung ongkos antar sesuai lokasi dan sepakati uang muka sebesar 30% untuk mengunci tanggal acara.</p>
    </li>
    <li className="how-step">
      <span className="how-step__num m-text-5" aria-hidden="true">03</span>
      <h3 className="how-step__title m-text-2" data-8b-motion="rise">Kami gelar</h3>
      <p className="how-step__text m-text-7">Tim kami datang, memasang tenda, lalu menata kursi dan meja sebelum acara dimulai.</p>
    </li>
    <li className="how-step">
      <span className="how-step__num m-text-5" aria-hidden="true">04</span>
      <h3 className="how-step__title m-text-2" data-8b-motion="rise">Kami bongkar</h3>
      <p className="how-step__text m-text-7">Setelah acara selesai, tim kami membongkar dan membawa pulang semuanya.</p>
    </li>
  </ol>
</section>

<section id="fitting" className="fitting" data-8b-section="fitting" aria-labelledby="fitting-title">
  <div className="fit-grid">
    <div className="fit-frame">
      <figure className="fit-photo"><Image src="/images/fit-denah.jpg" style={{ background: '#d9d9d9' }} alt="Tim Gelaran mengecek ukuran lokasi dan denah pemasangan tenda" width={1600} height={1943} sizes="(max-width: 760px) 92vw, 45vw" loading="eager" decoding="async" /></figure>
      <figure className="fit-photo"><Image src="/images/fit-kursi.jpg" style={{ background: '#0c2626' }} alt="Penataan barisan kursi tamu sesuai jumlah undangan" width={1600} height={2400} sizes="(max-width: 760px) 92vw, 45vw" loading="eager" decoding="async" /></figure>
      <figure className="fit-photo"><Image src="/images/fit-sound.jpg" style={{ background: '#f3f3f3' }} alt="Pengecekan suara mikrofon dan speaker di lokasi sebelum acara" width={1600} height={2589} sizes="(max-width: 760px) 92vw, 45vw" loading="eager" decoding="async" /></figure>
    </div>
    <div className="fit-copy">
      <div className="fit-head">
        <h2 id="fitting-title" className="m-text-2" data-8b-motion="rise">Dipasang rapi, bukan sekadar diantar.</h2>
        <p className="fit-intro m-text-7">Tenda yang pas ukurannya membuat acara lancar. Sebelum hari H, kami cek denah dan jumlah tamu bersama Anda.</p>
      </div>
      <ol className="fit-stories">
        <li className="fit-story">
          <h3 className="m-text-6">Denah lokasi</h3>
          <p className="m-text">Kami cek ukuran halaman atau jalan, arah angin, dan letak colokan sebelum tenda berdiri.</p>
        </li>
        <li className="fit-story">
          <h3 className="m-text-6">Kursi sesuai jumlah tamu</h3>
          <p className="m-text">Jumlah kursi dihitung dari jumlah tamu, ditambah cadangan sesuai jenis acara.</p>
        </li>
        <li className="fit-story">
          <h3 className="m-text-6">Sound dites dulu</h3>
          <p className="m-text">Mikrofon dan speaker dicoba di lokasi supaya suara jelas sampai barisan belakang.</p>
        </li>
      </ol>
    </div>
  </div>
</section>

<section id="care" className="care" data-8b-section="care" aria-labelledby="care-title">
  <div className="care-pin">
    <div className="care-head">
      <h2 id="care-title" className="m-text-2" data-8b-motion="rise">Sebelum dikirim, ada enam pengecekan.</h2>
      <p className="care-intro m-text-7">Tidak ada barang yang keluar gudang sebelum lolos semuanya.</p>
    </div>
    <ol className="care-track">
      <li className="care-panel care-panel--photo m-surface">
        <span className="care-tick" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
        <p className="care-step m-text-5">Pengecekan 1 dari 6</p>
        <h3 className="m-text-6">Bersih</h3>
        <p className="m-text-7">Kursi dan meja dilap, terpal tenda dicuci.</p>
        <div className="care-photo"><Image src="/images/care-bersih.jpg" style={{ background: '#262626' }} alt="Pengecekan kebersihan kursi, meja, dan terpal tenda" width={1000} height={667} sizes="(max-width: 760px) 85vw, 42vw" loading="eager" decoding="async" /></div>
      </li>
      <li className="care-panel care-panel--photo m-surface">
        <span className="care-tick" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
        <p className="care-step m-text-5">Pengecekan 2 dari 6</p>
        <h3 className="m-text-6">Kering</h3>
        <p className="m-text-7">Terpal dijemur sampai benar-benar kering supaya tidak berjamur.</p>
        <div className="care-photo"><Image src="/images/care-kering.jpg" style={{ background: '#c0d9d9' }} alt="Penjemuran terpal tenda hingga kering agar tidak berjamur" width={1600} height={1067} sizes="(max-width: 760px) 85vw, 42vw" loading="eager" decoding="async" /></div>
      </li>
      <li className="care-panel care-panel--photo m-surface">
        <span className="care-tick" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
        <p className="care-step m-text-5">Pengecekan 3 dari 6</p>
        <h3 className="m-text-6">Rangka lengkap</h3>
        <p className="m-text-7">Tiang dan sambungan dihitung dan diperiksa dari karat.</p>
        <div className="care-photo"><Image src="/images/care-rangka.jpg" style={{ background: '#262626' }} alt="Pemeriksaan kelengkapan tiang dan sambungan rangka tenda bebas karat" width={1000} height={667} sizes="(max-width: 760px) 85vw, 42vw" loading="eager" decoding="async" /></div>
      </li>
      <li className="care-panel care-panel--photo m-surface">
        <span className="care-tick" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
        <p className="care-step m-text-5">Pengecekan 4 dari 6</p>
        <h3 className="m-text-6">Terpal tanpa bocor</h3>
        <p className="m-text-7">Terpal dicek dari dalam, sobekan kecil ditambal sebelum disewakan.</p>
        <div className="care-photo"><Image src="/images/care-terpal.jpg" style={{ background: '#405973' }} alt="Pengecekan terpal tenda dari dalam untuk memastikan tidak bocor" width={1000} height={667} sizes="(max-width: 760px) 85vw, 42vw" loading="eager" decoding="async" /></div>
      </li>
      <li className="care-panel care-panel--photo m-surface">
        <span className="care-tick" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
        <p className="care-step m-text-5">Pengecekan 5 dari 6</p>
        <h3 className="m-text-6">Kabel aman</h3>
        <p className="m-text-7">Kabel dan stopkontak sound system dites supaya aman dipakai.</p>
        <div className="care-photo"><Image src="/images/care-kabel.jpg" style={{ background: '#d9d9d9' }} alt="Pemeriksaan keamanan kabel dan stopkontak sound system" width={1600} height={2031} sizes="(max-width: 760px) 85vw, 42vw" loading="eager" decoding="async" /></div>
      </li>
      <li className="care-panel care-panel--photo m-surface">
        <span className="care-tick" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" focusable="false"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
        <p className="care-step m-text-5">Pengecekan 6 dari 6</p>
        <h3 className="m-text-6">Diperbaiki</h3>
        <p className="m-text-7">Kursi goyah atau meja retak diperbaiki atau diganti.</p>
        <div className="care-photo"><Image src="/images/care-perbaikan.jpg" style={{ background: '#8c7373' }} alt="Perbaikan dan pengecekan kestabilan kursi serta meja di gudang" width={1600} height={1066} sizes="(max-width: 760px) 85vw, 42vw" loading="eager" decoding="async" /></div>
      </li>
    </ol>
  </div>
</section>

<section id="routes" className="routes" data-8b-section="routes" aria-labelledby="routes-title">
  <figure className="routes-photo" data-8b-motion="window"><Image src="/images/route-kirim.jpg" style={{ background: '#c0c0d9' }} alt="Armada angkut perlengkapan tenda dan kursi menuju lokasi acara" width={1600} height={1067} sizes="(max-width: 760px) 92vw, 42vw" decoding="async" /></figure>
  <div className="routes-copy">
    <h2 id="routes-title" className="m-text-2" data-8b-motion="rise">Kami antar sampai lokasi Anda.</h2>
    <p className="routes-intro m-text-7">Ongkos antar dan pasang menyesuaikan jarak dari gudang kami di Cipayung, Depok:</p>
    <table className="routes-table">
      <caption className="visually-hidden">Ongkos antar dan pasang per wilayah</caption>
      <thead>
        <tr><th scope="col">Wilayah</th><th scope="col">Jarak</th><th scope="col">Ongkos</th><th scope="col">Waktu pasang</th><th scope="col">Status</th></tr>
      </thead>
      <tbody>
        <tr><th scope="row" className="m-text-4">Kelurahan terdekat</th><td>3 km</td><td>Rp100.000</td><td>1 jam</td><td><span className="m-badge">Dekat</span></td></tr>
        <tr><th scope="row" className="m-text-4">Satu kecamatan</th><td>8 km</td><td>Rp200.000</td><td>2 jam</td><td><span className="m-badge">Sedang</span></td></tr>
        <tr><th scope="row" className="m-text-4">Kecamatan sebelah</th><td>15 km</td><td>Rp350.000</td><td>2 jam</td><td><span className="m-badge">Jauh</span></td></tr>
        <tr><th scope="row" className="m-text-4">Luar kota</th><td>25 km ke atas</td><td>Tanya WhatsApp</td><td>menyesuaikan</td><td><span className="m-badge">Tanya dulu</span></td></tr>
      </tbody>
    </table>
  </div>
</section>

<section id="trips" className="trips" data-8b-section="trips" aria-labelledby="trips-title">
  <div className="trips-head">
    <h2 id="trips-title" className="m-text-2" data-8b-motion="rise">Acara yang pernah kami gelar.</h2>
    <p className="trips-intro m-text-7">Beberapa dokumentasi pemasangan tenda dan cerita langsung dari tuan rumah yang pernah bekerja sama dengan kami.</p>
  </div>
  <div className="trips-stage">
    <ul className="trips-grid">
      <li className="trips-cell"><Image src="/images/trip-1.jpg" style={{ background: '#f3f3f3' }} alt="Dokumentasi acara hajatan pelanggan Gelaran" width={1600} height={2133} sizes="(max-width: 760px) 50vw, 33vw" loading="eager" decoding="async" /></li>
      <li className="trips-cell trips-cell--quote m-surface">
        <blockquote>
          <p className="trips-quote m-text-4">“Tenda datang sehari sebelumnya, dipasang rapi banget sampai karpetnya juga bersih wangi.”</p>
          <footer className="m-text-7">Ibu Ratna, Pengajian Keluarga</footer>
        </blockquote>
      </li>
      <li className="trips-cell"><Image src="/images/trip-2.jpg" style={{ background: '#262640' }} alt="Dokumentasi area tamu dan prasmanan acara pelanggan" width={1600} height={1067} sizes="(max-width: 760px) 50vw, 33vw" loading="eager" decoding="async" /></li>
      <li className="trips-cell trips-cell--quote m-surface">
        <blockquote>
          <p className="trips-quote m-text-4">“Hitungan kursinya pas, sound system jernih dari depan sampai ujung gang. Nggak perlu repot ngurus apa-apa.”</p>
          <footer className="m-text-7">Pak Hendra, Khitanan Putra</footer>
        </blockquote>
      </li>
      <li className="trips-cell trips-cell--centre"><Image src="/images/trip-centre.jpg" style={{ background: '#262626' }} alt="Dokumentasi keseluruhan tenda dan tata letak acara hajatan Gelaran" width={1600} height={900} sizes="100vw" loading="eager" decoding="async" /></li>
      <li className="trips-cell"><Image src="/images/trip-4.jpg" style={{ background: '#d9d9d9' }} alt="Dokumentasi detail penataan kursi tamu di bawah tenda" width={1600} height={2000} sizes="(max-width: 760px) 50vw, 33vw" loading="eager" decoding="async" /></li>
      <li className="trips-cell"><Image src="/images/trip-5.jpg" style={{ background: '#d9d9d9' }} alt="Dokumentasi suasana acara malam hari di bawah tenda Gelaran" width={1600} height={900} sizes="(max-width: 760px) 50vw, 33vw" loading="eager" decoding="async" /></li>
      <li className="trips-cell trips-cell--quote m-surface">
        <blockquote>
          <p className="trips-quote m-text-4">“Selesai acara langsung dibongkar rapi malam itu juga. Harga di kalkulator sama persis dengan tagihan akhir.”</p>
          <footer className="m-text-7">Mbak Sari &amp; Mas Dimas, Pernikahan</footer>
        </blockquote>
      </li>
      <li className="trips-cell"><Image src="/images/trip-6.jpg" style={{ background: '#c0c0c0' }} alt="Dokumentasi tim Gelaran setelah pemasangan perlengkapan acara" width={1600} height={1067} sizes="(max-width: 760px) 50vw, 33vw" loading="eager" decoding="async" /></li>
    </ul>
  </div>
</section>

<section id="faq" className="faq" data-8b-section="faq" aria-labelledby="faq-title">
  <div className="faq-side">
    <h2 id="faq-title" className="m-text-2" data-8b-motion="rise">Pertanyaan yang sering muncul</h2>
    <figure className="faq-photo" data-8b-motion="window"><Image src="/images/faq.jpg" style={{ background: '#26260c' }} alt="Tenda hajatan Gelaran terpasang kokoh melindungi area acara" width={1600} height={1067} sizes="(max-width: 760px) 92vw, 45vw" decoding="async" /></figure>
  </div>
  <div className="faq-list">
    <details className="faq-item m-surface">
      <summary className="m-text-4">Perlu pesan jauh hari?</summary>
      <p className="m-text-7">Untuk akhir pekan dan musim hajatan, sebaiknya pesan jauh hari. Hari biasa kami usahakan, kabari dulu lewat WhatsApp.</p>
    </details>
    <details className="faq-item m-surface">
      <summary className="m-text-4">Bagaimana kalau hujan?</summary>
      <p className="m-text-7">Tenda disewakan lengkap dengan terpal. Kabari kami kalau lokasi acara berpindah.</p>
    </details>
    <details className="faq-item m-surface">
      <summary className="m-text-4">Apakah ada uang muka?</summary>
      <p className="m-text-7">Ya, uang muka 30% dibayarkan saat tanggal dikunci. Pelunasan dilakukan setelah tenda dan perlengkapan selesai dipasang di lokasi.</p>
    </details>
    <details className="faq-item m-surface">
      <summary className="m-text-4">Kalau ada barang rusak?</summary>
      <p className="m-text-7">Lecet atau kotor wajar pemakaian tidak dikenakan biaya. Untuk barang hilang atau rusak berat, biaya perbaikan atau penggantian dibicarakan sesuai kesepakatan awal.</p>
    </details>
    <details className="faq-item m-surface">
      <summary className="m-text-4">Bisa antar ke luar kota?</summary>
      <p className="m-text-7">Bisa, ongkos menyesuaikan jarak. Lihat tabel wilayah antar atau tanya lewat WhatsApp.</p>
    </details>
    <details className="faq-item m-surface">
      <summary className="m-text-4">Bisa perpanjang sewa?</summary>
      <p className="m-text-7">Bisa, selama barang belum dipesan orang lain di tanggal berikutnya.</p>
    </details>
  </div>
</section>

<section id="visit" className="visit" data-8b-section="visit" aria-labelledby="visit-title">
  <div className="visit-frame"><div className="visit-zoom"><Image src="/images/visit-gudang.jpg" style={{ background: '#c0c0a6' }} alt="Gudang penyimpanan perlengkapan sewa tenda dan kursi Gelaran" width={1600} height={1067} sizes="100vw" decoding="async" /></div></div>
  <div className="visit-card m-surface">
    <h2 id="visit-title" className="m-text-2">Datang atau hubungi kami.</h2>
    <dl className="visit-details">
      <div><dt className="m-text-5">Gudang</dt><dd>Jl. Merpati Raya No. 42, Cipayung, Depok</dd></div>
      <div><dt className="m-text-5">Buka</dt><dd>Setiap hari, 08.00 sampai 18.00. Pesanan lewat WhatsApp dilayani sampai malam.</dd></div>
      <div><dt className="m-text-5">Telepon</dt><dd><a className="m-link" href="tel:+6285954638979">0859-5463-8979</a></dd></div>
      <div><dt className="m-text-5">Email</dt><dd><a className="m-link" href="mailto:halo@gelaran.id">halo@gelaran.id</a></dd></div>
    </dl>
    <div className="visit-actions">
      <a className="m-btn" href="mailto:halo@gelaran.id?subject=Pesan%20Gelaran"><span className="m-btn__label">Pesan lewat email</span><span className="m-btn__disc" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" /></svg></span></a>
      <a className="m-link visit-map" href="https://www.google.com/maps/search/?api=1&query=Cipayung+Depok">Lihat peta</a>
    </div>
  </div>
</section>

</main>

<footer id="footer" className="foot" data-8b-section="footer">
  <div className="foot-top">
    <form data-8b-placeholder="form" className="foot-form" action="#" method="post">
      <label className="foot-form__label m-text-4" htmlFor="foot-email">Tinggalkan email, kami hubungi balik</label>
      <div className="foot-form__row">
        <input id="foot-email" className="m-field" type="email" name="email" autoComplete="email" placeholder="Alamat email Anda" required />
        <button className="m-btn" type="submit"><span className="m-btn__label">Kirim</span><span className="m-btn__disc" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" /></svg></span></button>
      </div>
      <p className="foot-form__msg m-text-8" role="status" aria-live="polite" data-done="Terima kasih! Email Anda sudah kami catat, tim kami akan segera menghubungi Anda." data-invalid="Masukkan alamat email yang benar."></p>
    </form>
    <ul className="foot-links">
      <li><a data-8b-placeholder="social" className="m-link-3" href="https://www.instagram.com/">Instagram</a></li>
      <li><a data-8b-placeholder="social" className="m-link-3" href="#hitung">WhatsApp</a></li>
      <li><a className="m-link-3" href="#faq">Ketentuan sewa</a></li>
      <li><a className="m-link-3" href="#visit">Privasi</a></li>
    </ul>
  </div>
  <div className="foot-brand"><Image src="/logo-footer.png" alt="Gelaran: Kami yang gelar, Anda yang sambut." width={1000} height={294} sizes="(max-width: 760px) 88vw, 720px" decoding="async" /></div>
  <div className="foot-legal m-text-8">
    <p>© 2026 Baogoo Skilled Student Comunity.</p>
  </div>
</footer>
    </>
  );
}
