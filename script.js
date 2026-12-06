(function () {
    const STORAGE_KEY = 'mybidder_app_v2';
    const HOUR = 3600 * 1000;
    const now = Date.now();

    function createSeedState() {
        return {
            nextId: 100,
            currentUserId: null,
            users: [
                { id: 1, name: 'Administrator MyBidder', email: 'admin@mybidder.id', password: 'password', phone: '081100001234', role: 'admin', status: 'active', created_at: new Date(now - 30 * 24 * HOUR).toISOString() },
                { id: 2, name: 'Budi Santoso', email: 'user@mybidder.id', password: 'password', phone: '081234567890', role: 'user', status: 'active', created_at: new Date(now - 14 * 24 * HOUR).toISOString() },
                { id: 3, name: 'Raka Pratama', email: 'raka@mybidder.id', password: 'password', phone: '085612349988', role: 'user', status: 'active', created_at: new Date(now - 10 * 24 * HOUR).toISOString() },
            ],
            categories: [
                { id: 1, name: 'Koleksi & Barang Antik', slug: 'koleksi-barang-antik', description: 'Jam tangan vintage, koin kuno, dan barang peninggalan bernilai tinggi.' },
                { id: 2, name: 'Elektronik & Gadget Rare', slug: 'elektronik-gadget-rare', description: 'Konsol edisi terbatas, gadget retro, dan hardware langka.' },
                { id: 3, name: 'Sneakers & Streetwear', slug: 'sneakers-streetwear', description: 'Sneakers collector item, jaket vintage, dan apparel langka.' },
                { id: 4, name: 'Otomotif & Klasik', slug: 'otomotif-klasik', description: 'Kendaraan motor klasik, vespa antik, dan part orisinal langka.' },
                { id: 5, name: 'Seni & Karya Lukis', slug: 'seni-karya-lukis', description: 'Lukisan maestro, patung pahat, dan karya seni eksklusif.' },
            ],
            auctions: [
                {
                    id: 1, slug: 'jam-tangan-vintage-omega-seamaster-1968', title: 'Jam Tangan Vintage Omega Seamaster 1968 Automatic', category_id: 1,
                    description: 'Kondisi orisinal terawat, mesin Cal. 565 berjalan akurat, lengkap dengan box kayu kolektor dan sertifikat keaslian.',
                    starting_price: 12000000, min_increment: 500000, current_price: 14500000, buy_now_price: 22000000,
                    start_time: new Date(now - 2 * HOUR).toISOString(), end_time: new Date(now + 4 * HOUR).toISOString(), status: 'active',
                    winner_id: null, winner_verification_status: 'unsubmitted', winner_full_name: null, winner_phone: null, winner_address: null, winner_postal_code: null, winner_address_detail: null, winner_notes: null, winner_verification_note: null,
                    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80'], created_at: new Date(now - 3 * HOUR).toISOString(),
                },
                {
                    id: 2, slug: 'kamera-leica-m3-double-stroke-chrome', title: 'Kamera Analog Leica M3 Double Stroke Chrome + Summicron 50mm', category_id: 2,
                    description: 'Rangefinder legendaris Jerman buatan 1957, viewfinder jernih, shutter speed akurat, bebas jamur dan fog.',
                    starting_price: 28000000, min_increment: 1000000, current_price: 31000000, buy_now_price: 42000000,
                    start_time: new Date(now - 1 * HOUR).toISOString(), end_time: new Date(now + 6 * HOUR).toISOString(), status: 'active',
                    winner_id: null, winner_verification_status: 'unsubmitted', winner_full_name: null, winner_phone: null, winner_address: null, winner_postal_code: null, winner_address_detail: null, winner_notes: null, winner_verification_note: null,
                    images: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80'], created_at: new Date(now - 2 * HOUR).toISOString(),
                },
                {
                    id: 3, slug: 'nike-air-jordan-1-chicago-1985-og', title: 'Nike Air Jordan 1 High Chicago OG Collector Edition (US 10)', category_id: 3,
                    description: 'Deadstock display grade lengkap dengan tag asli dan kotak orisinal. Tersimpan dalam ruang pengatur kelembapan.',
                    starting_price: 9500000, min_increment: 500000, current_price: 11000000, buy_now_price: 17500000,
                    start_time: new Date(now - 3 * HOUR).toISOString(), end_time: new Date(now + 2 * HOUR + 1800000).toISOString(), status: 'active',
                    winner_id: null, winner_verification_status: 'unsubmitted', winner_full_name: null, winner_phone: null, winner_address: null, winner_postal_code: null, winner_address_detail: null, winner_notes: null, winner_verification_note: null,
                    images: ['https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=80'], created_at: new Date(now - 4 * HOUR).toISOString(),
                },
                {
                    id: 4, slug: 'lukisan-kanvas-senja-nusantara-1979', title: 'Lukisan Kanvas Cat Minyak "Senja Nusantara" (1979)', category_id: 5,
                    description: 'Ukuran 120x90 cm dengan bingkai kayu jati ukir tangan asli. Disertai surat provenans galeri.',
                    starting_price: 7000000, min_increment: 500000, current_price: 8500000, buy_now_price: null,
                    start_time: new Date(now - 28 * HOUR).toISOString(), end_time: new Date(now - 4 * HOUR).toISOString(), status: 'ended',
                    winner_id: 2, winner_verification_status: 'unsubmitted', winner_full_name: null, winner_phone: null, winner_address: null, winner_postal_code: null, winner_address_detail: null, winner_notes: null, winner_verification_note: null,
                    images: ['https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=80'], created_at: new Date(now - 30 * HOUR).toISOString(),
                },
                {
                    id: 5, slug: 'vespa-sprint-bagol-1974-restorasi-full-ori', title: 'Vespa Sprint 150 Bagol 1974 Restorasi Full Orisinal', category_id: 4,
                    description: 'Surat lengkap BPKB & STNK akur, mesin halus siap jalan, cat oven mulus dengan aksesoris katalog Italia.',
                    starting_price: 35000000, min_increment: 1000000, current_price: 35000000, buy_now_price: 48000000,
                    start_time: new Date(now + 24 * HOUR).toISOString(), end_time: new Date(now + 72 * HOUR).toISOString(), status: 'draft',
                    winner_id: null, winner_verification_status: 'unsubmitted', winner_full_name: null, winner_phone: null, winner_address: null, winner_postal_code: null, winner_address_detail: null, winner_notes: null, winner_verification_note: null,
                    images: ['https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=80'], created_at: new Date(now - 1 * HOUR).toISOString(),
                },
                {
                    id: 6, slug: 'rolex-datejust-16014-two-tone-1984', title: 'Rolex Datejust 16014 Fluted Bezel 1984 Fullset', category_id: 1,
                    description: 'Dial silver sunburst mulus tanpa oksidasi, jubilee bracelet kencang, lengkap box & garansi vintage.',
                    starting_price: 55000000, min_increment: 1500000, current_price: 62500000, buy_now_price: 78000000,
                    start_time: new Date(now - 48 * HOUR).toISOString(), end_time: new Date(now - 12 * HOUR).toISOString(), status: 'settled',
                    winner_id: 3, winner_verification_status: 'approved', winner_full_name: 'Raka Pratama', winner_phone: '085612349988',
                    winner_address: 'Jl. Kemang Raya No. 42, Jakarta Selatan', winner_postal_code: '12730', winner_address_detail: 'Tower B Lt. 12',
                    winner_notes: 'Kirim dengan asuransi kayu', winner_verification_note: 'Data lengkap dan valid',
                    images: ['https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80'], created_at: new Date(now - 50 * HOUR).toISOString(),
                },
            ],
            bids: [
                { id: 1, auction_id: 1, user_id: 3, amount: 13500000, status: 'valid', disqualified_reason: null, created_at: new Date(now - 50 * 60000).toISOString() },
                { id: 2, auction_id: 1, user_id: 2, amount: 14500000, status: 'valid', disqualified_reason: null, created_at: new Date(now - 18 * 60000).toISOString() },
                { id: 3, auction_id: 2, user_id: 3, amount: 31000000, status: 'valid', disqualified_reason: null, created_at: new Date(now - 25 * 60000).toISOString() },
                { id: 4, auction_id: 3, user_id: 2, amount: 11000000, status: 'valid', disqualified_reason: null, created_at: new Date(now - 12 * 60000).toISOString() },
                { id: 5, auction_id: 4, user_id: 2, amount: 8500000, status: 'valid', disqualified_reason: null, created_at: new Date(now - 6 * HOUR).toISOString() },
                { id: 6, auction_id: 6, user_id: 3, amount: 62500000, status: 'valid', disqualified_reason: null, created_at: new Date(now - 14 * HOUR).toISOString() },
            ],
            payments: [
                {
                    id: 1, auction_id: 6, user_id: 3, amount: 62500000, bank_name: 'BCA', account_name: 'Raka Pratama', account_number: '8290112233',
                    proof_image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=600&q=80',
                    status: 'verified', shipping_status: 'shipped', courier_name: 'JNE YES', tracking_number: 'JNE889012344ID',
                    admin_notes: 'Dana masuk sesuai invoice', created_at: new Date(now - 10 * HOUR).toISOString(),
                },
            ],
            notifications: [
                { id: 1, user_id: 2, type: 'auction_won', title: 'Selamat! Anda Memenangkan Lelang!', message: 'Anda memenangkan lot "Lukisan Kanvas Cat Minyak Senja Nusantara (1979)" sebesar Rp 8.500.000. Silakan lengkapi formulir data & alamat pengiriman.', url: 'kemenangan.html', is_read: false, created_at: new Date(now - 3 * HOUR).toISOString() },
                { id: 2, user_id: 2, type: 'bid_placed', title: 'Penawaran Anda Tercatat', message: 'Tawaran Rp 14.500.000 pada "Jam Tangan Vintage Omega Seamaster 1968" saat ini menjadi penawaran tertinggi.', url: 'detail.html?slug=jam-tangan-vintage-omega-seamaster-1968', is_read: false, created_at: new Date(now - 18 * 60000).toISOString() },
            ],
        };
    }

    function loadState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) {
                const seed = createSeedState();
                localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
                return seed;
            }
            return JSON.parse(raw);
        } catch {
            return createSeedState();
        }
    }

    const DOM = {
        byId(id) {
            return document.getElementById(id);
        },
        clone(templateId) {
            const tpl = document.getElementById(templateId);
            return tpl ? tpl.content.firstElementChild.cloneNode(true) : null;
        },
        setText(el, text) {
            if (el) el.textContent = text ?? '';
        },
        setHidden(el, hidden) {
            if (el) el.classList.toggle('d-none', Boolean(hidden));
        },
        swapClasses(el, removeList, addList) {
            if (!el) return;
            if (removeList.length) el.classList.remove(...removeList);
            if (addList.length) el.classList.add(...addList);
        },
    };

    const UI = {
        formatRupiah(n) {
            return 'Rp ' + Math.round(Number(n) || 0).toLocaleString('id-ID');
        },
        formatDateTime(iso) {
            if (!iso) return '-';
            return new Date(iso).toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
        },
        formatCountdown(iso) {
            const diff = Math.max(0, new Date(iso).getTime() - Date.now());
            if (diff <= 0) return '00:00:00';
            const t = Math.floor(diff / 1000);
            return `${String(Math.floor(t / 3600)).padStart(2, '0')}:${String(Math.floor((t % 3600) / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
        },
        toLocalDateTimeInput(iso) {
            const d = new Date(iso);
            return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
        },
        paginate(list, page = 1, perPage = 6) {
            const total = list.length;
            const totalPages = Math.max(1, Math.ceil(total / perPage));
            const current = Math.min(Math.max(1, page), totalPages);
            const start = (current - 1) * perPage;
            return { items: list.slice(start, start + perPage), total, perPage, current, totalPages, from: total ? start + 1 : 0, to: Math.min(start + perPage, total) };
        },
        pageUrl(file, params, sub = '') {
            const qs = new URLSearchParams();
            Object.entries(params || {}).forEach(([k, v]) => {
                if (v !== '' && v !== null && v !== undefined) qs.set(k, String(v));
            });
            const str = qs.toString();
            if (sub) return `${file}#${sub}${str ? `?${str}` : ''}`;
            return `${file}${str ? `#?${str}` : ''}`;
        },
        renderPagination(container, p, urlFn) {
            if (!container) return;
            container.replaceChildren();
            if (p.total <= 0) return;

            const bar = DOM.clone('tpl-pagination');
            if (!bar) return;

            DOM.setText(bar.querySelector('[data-pg-range]'), `${p.from}–${p.to}`);
            DOM.setText(bar.querySelector('[data-pg-total]'), String(p.total));
            DOM.setText(bar.querySelector('[data-pg-perpage]'), `Maks. ${p.perPage}/hal`);

            const controls = bar.querySelector('[data-pg-controls]');
            const single = bar.querySelector('[data-pg-single]');

            if (p.totalPages > 1) {
                const addLink = (label, href, extraClasses, disabled = false) => {
                    const link = DOM.clone('tpl-page-link');
                    link.textContent = label;
                    extraClasses.forEach((cls) => link.classList.add(cls));
                    if (disabled) {
                        link.setAttribute('aria-disabled', 'true');
                        link.classList.add('btn-light', 'border', 'disabled', 'text-secondary');
                    } else {
                        link.setAttribute('href', href);
                    }
                    controls.appendChild(link);
                };

                const navEnabled = ['btn-light', 'bg-white', 'border'];
                addLink('« Awal', urlFn(1), p.current > 1 ? navEnabled : [], p.current <= 1);
                addLink('‹ Sebelumnya', urlFn(p.current - 1), p.current > 1 ? navEnabled : [], p.current <= 1);

                for (let n = 1; n <= p.totalPages; n += 1) {
                    const cls = n === p.current ? ['btn-dark'] : ['btn-light', 'bg-white', 'border'];
                    addLink(String(n), urlFn(n), cls, false);
                }

                addLink('Selanjutnya ›', urlFn(p.current + 1), p.current < p.totalPages ? navEnabled : [], p.current >= p.totalPages);
                addLink('Akhir »', urlFn(p.totalPages), p.current < p.totalPages ? navEnabled : [], p.current >= p.totalPages);
                DOM.setHidden(controls, false);
                DOM.setHidden(single, true);
            } else {
                DOM.setHidden(controls, true);
                DOM.setHidden(single, false);
            }

            container.appendChild(bar);
        },
        toast(title, message, type = 'success') {
            const root = DOM.byId('toast-root');
            if (!root) return;
            const el = DOM.clone('tpl-toast');
            if (!el) return;
            if (type === 'error') el.classList.add('app-toast-error');
            DOM.setText(el.querySelector('[data-toast-title]'), title);
            DOM.setText(el.querySelector('[data-toast-message]'), message);
            root.appendChild(el);
            setTimeout(() => el.remove(), 3500);
        },
        compressToWebP(file) {
            return new Promise((resolve) => {
                const reader = new FileReader();
                reader.onload = (ev) => {
                    const img = new Image();
                    img.onload = () => {
                        const max = 1200;
                        let { width, height } = img;
                        if (width > max || height > max) {
                            const r = Math.min(max / width, max / height);
                            width = Math.round(width * r);
                            height = Math.round(height * r);
                        }
                        const canvas = document.createElement('canvas');
                        canvas.width = width;
                        canvas.height = height;
                        canvas.getContext('2d').drawImage(img, 0, 0, width, height);
                        resolve(canvas.toDataURL('image/webp', 0.78));
                    };
                    img.src = ev.target.result;
                };
                reader.readAsDataURL(file);
            });
        },
        openModal(id) {
            UI.closeModal();
            DOM.setHidden(DOM.byId(id), false);
        },
        closeModal() {
            document.querySelectorAll('[data-modal-backdrop]').forEach((el) => DOM.setHidden(el, true));
        },
    };

    const Store = {
        state: loadState(),
        save() {
            try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state)); } catch {}
            render();
        },
        nextId() { this.state.nextId = (this.state.nextId || 100) + 1; return this.state.nextId; },
        getCurrentUser() { return this.state.users.find((u) => u.id === this.state.currentUserId) || null; },
        isAdmin(u) { const x = u || this.getCurrentUser(); return Boolean(x && x.role === 'admin'); },
        getCategory(id) { return this.state.categories.find((c) => c.id === Number(id)) || { id: 0, name: 'Koleksi', slug: 'all' }; },
        getUser(id) { return this.state.users.find((u) => u.id === Number(id)) || null; },
        isLive(a, t = Date.now()) { return a.status === 'active' && new Date(a.start_time).getTime() <= t && new Date(a.end_time).getTime() > t; },
        isUpcoming(a, t = Date.now()) { return a.status === 'active' && new Date(a.start_time).getTime() > t; },
        hasEnded(a, t = Date.now()) { return a.status === 'ended' || a.status === 'settled' || (a.status === 'active' && new Date(a.end_time).getTime() <= t); },
        maskName(name) {
            if (!name) return 'Anonim';
            const s = String(name).trim();
            return s.length <= 2 ? s[0] + '*' : s[0] + '***' + s[s.length - 1];
        },
        getValidBids(aid) { return this.state.bids.filter((b) => b.auction_id === Number(aid) && b.status === 'valid').sort((a, b) => b.amount - a.amount || b.id - a.id); },
        getPayment(aid) { return this.state.payments.find((p) => p.auction_id === Number(aid)) || null; },
        getInvoice(a) {
            const d = new Date(a.end_time || Date.now());
            return `INV-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}-${String(a.id).padStart(4, '0')}`;
        },
        addNotif(uid, type, title, message, url = 'notifikasi.html') {
            this.state.notifications.unshift({ id: this.nextId(), user_id: Number(uid), type, title, message, url, is_read: false, created_at: new Date().toISOString() });
        },
        closeEnded() {
            const t = Date.now();
            let changed = false;
            this.state.auctions.forEach((a) => {
                if (a.status === 'active' && new Date(a.end_time).getTime() <= t) {
                    const top = this.getValidBids(a.id)[0] || null;
                    a.status = 'ended';
                    a.winner_id = top ? top.user_id : null;
                    a.current_price = top ? top.amount : a.starting_price;
                    changed = true;
                    if (top) this.addNotif(top.user_id, 'auction_won', `Selamat! Anda Memenangkan Lelang! (${this.getInvoice(a)})`, `Anda memenangkan "${a.title}" sebesar ${UI.formatRupiah(a.current_price)}.`, 'kemenangan.html');
                }
            });
            if (changed) try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state)); } catch {}
            return changed;
        },
        login(email, password) {
            const u = this.state.users.find((x) => x.email.toLowerCase() === email.trim().toLowerCase() && x.password === password);
            if (!u) return { ok: false, error: 'Email atau kata sandi tidak cocok.' };
            if (u.status === 'suspended') return { ok: false, error: 'Akun Anda sedang ditangguhkan oleh Administrator.' };
            this.state.currentUserId = u.id;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
            return { ok: true, user: u };
        },
        register({ name, email, phone, password }) {
            if (this.state.users.some((x) => x.email.toLowerCase() === email.trim().toLowerCase())) return { ok: false, error: 'Alamat email ini sudah terdaftar.' };
            const u = { id: this.nextId(), name: name.trim(), email: email.trim().toLowerCase(), phone: phone.trim(), password, role: 'user', status: 'active', created_at: new Date().toISOString() };
            this.state.users.push(u);
            this.state.currentUserId = u.id;
            this.addNotif(u.id, 'welcome', 'Selamat Datang di MyBidder.ID', 'Akun penawar Anda siap digunakan untuk mengikuti sesi lelang langsung.', 'katalog.html');
            localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
            return { ok: true, user: u };
        },
        logout() {
            this.state.currentUserId = null;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
        },
        placeBid(aid, amount, isBuyNow = false) {
            this.closeEnded();
            const user = this.getCurrentUser();
            if (!user) return { ok: false, error: 'Silakan masuk ke akun Anda terlebih dahulu.' };
            if (this.isAdmin(user)) return { ok: false, error: 'Akun Administrator tidak dapat mengajukan penawaran.' };
            const a = this.state.auctions.find((x) => x.id === Number(aid));
            if (!a || !this.isLive(a)) return { ok: false, error: 'Sesi lelang sudah ditutup atau belum berlangsung.' };
            const top = this.getValidBids(a.id)[0] || null;
            if (isBuyNow) {
                const p = a.buy_now_price;
                this.state.bids.push({ id: this.nextId(), auction_id: a.id, user_id: user.id, amount: p, status: 'valid', disqualified_reason: null, created_at: new Date().toISOString() });
                a.current_price = p; a.status = 'ended'; a.winner_id = user.id; a.end_time = new Date().toISOString();
                if (top && top.user_id !== user.id) this.addNotif(top.user_id, 'outbid', 'Lot Dibeli Instan (Buy Now)', `Lot "${a.title}" telah dibeli langsung seharga ${UI.formatRupiah(p)}.`, `detail.html?slug=${a.slug}`);
                this.addNotif(user.id, 'auction_won', `Selamat! Buy Now Berhasil (${this.getInvoice(a)})`, `Anda resmi memenangkan "${a.title}" sebesar ${UI.formatRupiah(p)}.`, 'kemenangan.html');
                this.save();
                return { ok: true, message: 'Beli Sekarang berhasil! Anda ditetapkan sebagai pemenang resmi.' };
            }
            if (top && top.user_id === user.id) return { ok: false, error: 'Anda sudah memegang tawaran tertinggi saat ini.' };
            const minReq = top ? top.amount + a.min_increment : a.starting_price;
            const num = Math.round(Number(amount));
            if (num < minReq) return { ok: false, error: `Nominal minimal penawaran adalah ${UI.formatRupiah(minReq)}.` };
            this.state.bids.push({ id: this.nextId(), auction_id: a.id, user_id: user.id, amount: num, status: 'valid', disqualified_reason: null, created_at: new Date().toISOString() });
            a.current_price = num;
            if (top && top.user_id !== user.id) this.addNotif(top.user_id, 'outbid', 'Tawaran Anda Terlampaui!', `Tawaran Anda pada "${a.title}" dilampaui menjadi ${UI.formatRupiah(num)}.`, `detail.html?slug=${a.slug}`);
            this.save();
            return { ok: true, message: `Tawaran ${UI.formatRupiah(num)} berhasil dicatat sebagai tawaran tertinggi.` };
        },
        submitVerif(aid, d) {
            const u = this.getCurrentUser();
            const a = this.state.auctions.find((x) => x.id === Number(aid) && x.winner_id === u?.id);
            if (!a) return { ok: false, error: 'Lot tidak ditemukan.' };
            Object.assign(a, { winner_verification_status: 'pending', winner_full_name: d.full_name, winner_phone: d.phone, winner_address: d.address, winner_postal_code: d.postal_code, winner_address_detail: d.address_detail || '', winner_notes: d.notes || '', winner_verification_note: null });
            this.save();
            return { ok: true, message: 'Formulir data & alamat terkirim! Tunggu verifikasi Admin maksimal 1x24 jam.' };
        },
        submitPay(aid, d) {
            const u = this.getCurrentUser();
            const a = this.state.auctions.find((x) => x.id === Number(aid) && x.winner_id === u?.id);
            if (!a || a.winner_verification_status !== 'approved') return { ok: false, error: 'Data pemenang harus diverifikasi Admin terlebih dahulu.' };
            const ex = this.getPayment(a.id);
            const rec = { id: ex ? ex.id : this.nextId(), auction_id: a.id, user_id: u.id, amount: a.current_price, bank_name: d.bank_name, account_name: d.account_name, account_number: d.account_number, proof_image: d.proof_image, status: 'pending_verification', shipping_status: 'processing', courier_name: null, tracking_number: null, admin_notes: null, created_at: new Date().toISOString() };
            if (ex) Object.assign(ex, rec); else this.state.payments.unshift(rec);
            this.save();
            return { ok: true, message: 'Bukti pembayaran berhasil dikirim dan menunggu validasi Admin.' };
        },
        saveAuction(d, editId = null) {
            const slugBase = String(d.title || 'lot').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
            if (editId) {
                const a = this.state.auctions.find((x) => x.id === Number(editId));
                if (!a || a.status !== 'draft') return { ok: false, error: 'Hanya barang berstatus Draft yang dapat diedit.' };
                Object.assign(a, { title: d.title, category_id: Number(d.category_id), description: d.description, starting_price: Number(d.starting_price), min_increment: Number(d.min_increment), current_price: Number(d.starting_price), buy_now_price: d.buy_now_price ? Number(d.buy_now_price) : null, start_time: new Date(d.start_time).toISOString(), end_time: new Date(d.end_time).toISOString(), status: d.status || 'draft', images: d.images?.length ? d.images : a.images });
                this.save();
                return { ok: true };
            }
            const id = this.nextId();
            this.state.auctions.unshift({ id, slug: `${slugBase}-${id}`, title: d.title, category_id: Number(d.category_id), description: d.description, starting_price: Number(d.starting_price), min_increment: Number(d.min_increment), current_price: Number(d.starting_price), buy_now_price: d.buy_now_price ? Number(d.buy_now_price) : null, start_time: new Date(d.start_time).toISOString(), end_time: new Date(d.end_time).toISOString(), status: d.status || 'draft', winner_id: null, winner_verification_status: 'unsubmitted', winner_full_name: null, winner_phone: null, winner_address: null, winner_postal_code: null, winner_address_detail: null, winner_notes: null, winner_verification_note: null, images: d.images?.length ? d.images : ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80'], created_at: new Date().toISOString() });
            this.save();
            return { ok: true };
        },
        deleteAuction(id) {
            const idx = this.state.auctions.findIndex((a) => a.id === Number(id));
            if (idx === -1 || this.state.auctions[idx].status !== 'draft') return { ok: false, error: 'Barang Live/Selesai tidak dapat dihapus.' };
            this.state.auctions.splice(idx, 1);
            this.save();
            return { ok: true };
        },
        publishAuction(id) {
            const a = this.state.auctions.find((x) => x.id === Number(id));
            if (!a) return;
            a.status = 'active';
            if (new Date(a.start_time).getTime() > Date.now()) a.start_time = new Date().toISOString();
            this.save();
        },
        closeAuction(id) {
            const a = this.state.auctions.find((x) => x.id === Number(id));
            if (!a) return;
            const top = this.getValidBids(a.id)[0] || null;
            a.status = 'ended'; a.end_time = new Date().toISOString(); a.winner_id = top ? top.user_id : null; a.current_price = top ? top.amount : a.starting_price;
            if (top) this.addNotif(top.user_id, 'auction_won', `Selamat! Anda Memenangkan Lelang! (${this.getInvoice(a)})`, `Anda ditetapkan sebagai pemenang "${a.title}" sebesar ${UI.formatRupiah(a.current_price)}.`, 'kemenangan.html');
            this.save();
        },
        verifyBidder(bidId, action, note = '') {
            const bid = this.state.bids.find((b) => b.id === Number(bidId));
            const a = bid ? this.state.auctions.find((x) => x.id === bid.auction_id) : null;
            if (!bid || !a) return;
            if (action === 'reject') {
                a.winner_verification_status = 'rejected';
                a.winner_verification_note = note || 'Mohon lengkapi kembali alamat, kode pos, dan nomor telepon aktif.';
                this.addNotif(bid.user_id, 'payment_rejected', 'Perbaikan Data Verifikasi Diperlukan', `Admin meminta perbaikan data untuk "${a.title}". Catatan: ${a.winner_verification_note}`, 'kemenangan.html');
            } else {
                if (!a.winner_id) { a.winner_id = bid.user_id; a.status = 'ended'; a.current_price = bid.amount; }
                a.winner_verification_status = 'approved'; a.winner_verification_note = note || null;
                this.addNotif(bid.user_id, 'payment_verified', 'Data Terverifikasi! Siap Lanjut ke Pembayaran', `Data & alamat Anda untuk "${a.title}" telah diverifikasi Admin. Silakan lanjut pembayaran.`, 'kemenangan.html');
            }
            this.save();
        },
        disqualifyBid(bidId, reason) {
            const bid = this.state.bids.find((b) => b.id === Number(bidId));
            if (!bid) return;
            bid.status = 'disqualified'; bid.disqualified_reason = reason;
            const a = this.state.auctions.find((x) => x.id === bid.auction_id);
            if (a) {
                const top = this.getValidBids(a.id)[0] || null;
                a.current_price = top ? top.amount : a.starting_price;
                if (a.winner_id === bid.user_id) a.winner_id = top ? top.user_id : null;
                this.addNotif(bid.user_id, 'bid_disqualified', 'Tawaran Anda Didiskualifikasi', `Tawaran pada "${a.title}" dibatalkan: ${reason}`, `detail.html?slug=${a.slug}`);
            }
            this.save();
        },
        restoreBid(bidId) {
            const bid = this.state.bids.find((b) => b.id === Number(bidId));
            if (!bid) return;
            bid.status = 'valid'; bid.disqualified_reason = null;
            const a = this.state.auctions.find((x) => x.id === bid.auction_id);
            if (a) { const top = this.getValidBids(a.id)[0] || null; a.current_price = top ? top.amount : a.starting_price; }
            this.save();
        },
        setWinner(bidId) {
            const bid = this.state.bids.find((b) => b.id === Number(bidId));
            const a = bid ? this.state.auctions.find((x) => x.id === bid.auction_id) : null;
            if (!bid || !a || bid.status !== 'valid') return;
            a.winner_id = bid.user_id; a.status = 'ended'; a.current_price = bid.amount; a.end_time = new Date().toISOString();
            this.addNotif(bid.user_id, 'auction_won', `Selamat! Anda Pemenang Resmi (${this.getInvoice(a)})`, `Anda ditetapkan sebagai pemenang "${a.title}" sebesar ${UI.formatRupiah(bid.amount)}.`, 'kemenangan.html');
            this.save();
        },
        validatePay(pid, action, notes = '') {
            const p = this.state.payments.find((x) => x.id === Number(pid));
            const a = p ? this.state.auctions.find((x) => x.id === p.auction_id) : null;
            if (!p) return;
            p.status = action === 'verify' ? 'verified' : 'rejected'; p.admin_notes = notes || null;
            if (action === 'verify' && a) { a.status = 'settled'; this.addNotif(p.user_id, 'payment_verified', 'Pembayaran Terverifikasi (Lunas)', `Pelunasan untuk "${a.title}" telah diverifikasi.`, 'kemenangan.html'); }
            else if (a) this.addNotif(p.user_id, 'payment_rejected', 'Bukti Pembayaran Ditolak', `Bukti pembayaran untuk "${a.title}" ditolak.`, 'kemenangan.html');
            this.save();
        },
        saveShip(pid, courier, tracking) {
            const p = this.state.payments.find((x) => x.id === Number(pid));
            const a = p ? this.state.auctions.find((x) => x.id === p.auction_id) : null;
            if (!p) return;
            p.courier_name = courier; p.tracking_number = tracking; p.shipping_status = 'shipped';
            if (a) this.addNotif(p.user_id, 'item_shipped', 'Barang Lelang Telah Dikirim', `Lot "${a.title}" dikirim via ${courier} (${tracking}).`, 'kemenangan.html');
            this.save();
        },
        addCat(name, desc) {
            const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
            this.state.categories.push({ id: this.nextId(), name: name.trim(), slug, description: desc.trim() });
            this.save();
        },
        delCat(id) {
            if (this.state.auctions.some((a) => a.category_id === Number(id))) return { ok: false, error: 'Kategori masih memiliki barang lelang.' };
            this.state.categories = this.state.categories.filter((c) => c.id !== Number(id));
            this.save();
            return { ok: true };
        },
        toggleUser(id) {
            const u = this.state.users.find((x) => x.id === Number(id));
            if (!u || u.role === 'admin') return;
            u.status = u.status === 'active' ? 'suspended' : 'active';
            this.save();
        },
    };

    function updateYears() {
        const year = String(new Date().getFullYear());
        document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = year; });
    }

    function hydrateNavbar(opts = {}) {
        const catList = DOM.byId('nav-cat-list');
        if (!catList) return;

        const user = Store.getCurrentUser();
        const cats = Store.state.categories;
        const selectedCat = opts.category || 'all';
        const activeCat = cats.find((c) => c.slug === selectedCat) || { name: 'Semua kategori' };

        DOM.setText(DOM.byId('nav-active-cat'), activeCat.name);

        const searchInput = DOM.byId('nav-search-input');
        if (searchInput && opts.search !== undefined) {
            searchInput.value = opts.search || '';
        }

        catList.replaceChildren();
        const appendCatItem = (label, href, isActive) => {
            const item = DOM.clone('tpl-nav-cat-item');
            if (!item) return;
            item.textContent = label;
            item.setAttribute('href', href);
            if (isActive) item.classList.add('active');
            catList.appendChild(item);
        };
        appendCatItem('Semua kategori', 'katalog.html', selectedCat === 'all');
        cats.forEach((c) => appendCatItem(c.name, `katalog.html#?category=${encodeURIComponent(c.slug)}`, selectedCat === c.slug));

        DOM.setHidden(DOM.byId('nav-auth-user'), !user);
        DOM.setHidden(DOM.byId('nav-auth-guest'), Boolean(user));

        if (!user) return;

        const notifs = Store.state.notifications.filter((n) => n.user_id === user.id);
        const unread = notifs.filter((n) => !n.is_read).length;

        const badge = DOM.byId('nav-notif-badge');
        DOM.setText(badge, String(unread));
        DOM.setHidden(badge, unread <= 0);

        DOM.setText(DOM.byId('nav-notif-title'), `Notifikasi terbaru${unread > 0 ? ` (${unread} baru)` : ''}`);
        DOM.setHidden(DOM.byId('nav-mark-all-read'), unread <= 0);

        const notifList = DOM.byId('nav-notif-list');
        const notifEmpty = DOM.byId('nav-notif-empty');
        notifList.replaceChildren();
        const recentNotifs = notifs.slice(0, 5);
        DOM.setHidden(notifEmpty, recentNotifs.length > 0);
        recentNotifs.forEach((n) => {
            const item = DOM.clone('tpl-nav-notif-item');
            if (!item) return;
            item.setAttribute('href', n.url);
            item.setAttribute('data-read-notif', String(n.id));
            if (!n.is_read) item.classList.add('bg-amber-soft-40');
            DOM.setText(item.querySelector('[data-notif-title]'), n.title);
            DOM.setText(item.querySelector('[data-notif-message]'), n.message);
            DOM.setText(item.querySelector('[data-notif-time]'), UI.formatDateTime(n.created_at));
            notifList.appendChild(item);
        });

        DOM.setText(DOM.byId('nav-user-initial'), user.name ? user.name[0].toUpperCase() : 'U');
        DOM.setText(DOM.byId('nav-user-name'), user.name);
        DOM.setText(DOM.byId('nav-profile-name'), user.name);
        DOM.setText(DOM.byId('nav-profile-email'), user.email);

        const isAdmin = Store.isAdmin(user);
        DOM.setHidden(DOM.byId('nav-link-admin'), !isAdmin);
        DOM.setHidden(DOM.byId('nav-links-user'), isAdmin);
    }

    function buildAuctionCard(a) {
        const col = DOM.clone('tpl-auction-card');
        if (!col) return null;

        const isAdmin = Store.isAdmin();
        const cat = Store.getCategory(a.category_id);
        const bids = Store.getValidBids(a.id);
        const isEnded = Store.hasEnded(a);
        const lastBidder = isEnded
            ? (a.winner_id ? Store.maskName(Store.getUser(a.winner_id)?.name) : 'Tidak ada pemenang')
            : (bids[0] ? Store.maskName(Store.getUser(bids[0].user_id)?.name) : 'Belum ada');

        const link = col.querySelector('[data-card-link]');
        link.setAttribute('href', `detail.html?slug=${encodeURIComponent(a.slug)}`);

        const img = col.querySelector('[data-card-img]');
        img.src = a.images[0] || '';
        img.alt = a.title;

        DOM.setHidden(col.querySelector('[data-card-badge-ended]'), !isEnded);
        DOM.setHidden(col.querySelector('[data-card-badge-live]'), isEnded);
        DOM.setText(col.querySelector('[data-card-bid-count]'), `${bids.length} tawaran`);
        DOM.setText(col.querySelector('[data-card-timer-label]'), isEnded ? 'Status' : 'Sisa waktu');

        const timerVal = col.querySelector('[data-card-timer-value]');
        if (isEnded) {
            timerVal.removeAttribute('data-countdown');
            timerVal.textContent = 'Ditutup';
        } else {
            timerVal.setAttribute('data-countdown', a.end_time);
            timerVal.textContent = UI.formatCountdown(a.end_time);
        }

        DOM.setText(col.querySelector('[data-card-category]'), cat.name);
        DOM.setText(col.querySelector('[data-card-title]'), a.title);
        DOM.setText(col.querySelector('[data-card-starting-price]'), UI.formatRupiah(a.starting_price));
        DOM.setText(col.querySelector('[data-card-price-label]'), isEnded ? 'Harga akhir' : 'Tawaran tertinggi');
        DOM.setText(col.querySelector('[data-card-last-bidder]'), lastBidder);
        DOM.setText(col.querySelector('[data-card-current-price]'), UI.formatRupiah(a.current_price || a.starting_price));

        const cta = col.querySelector('[data-card-cta]');
        cta.textContent = isEnded ? 'Lihat hasil lelang' : isAdmin ? 'Pantau lot' : 'Tawar sekarang';
        if (isEnded || isAdmin) {
            cta.classList.add('btn-light', 'text-dark');
        } else {
            cta.classList.add('btn-dark');
        }

        return col;
    }

    function renderCardGrid(container, list) {
        if (!container) return;
        container.replaceChildren();
        list.forEach((a) => {
            const card = buildAuctionCard(a);
            if (card) container.appendChild(card);
        });
    }

    function renderLanding(q) {
        Store.closeEnded();
        const user = Store.getCurrentUser();
        const selCat = q.category || 'all';
        hydrateNavbar({ category: selCat });

        const live = Store.state.auctions.filter((a) => Store.isLive(a));
        const closed = Store.state.auctions.filter((a) => a.status === 'ended' || a.status === 'settled');
        const latestBid = Store.state.bids.filter((b) => b.status === 'valid').slice().sort((a, b) => new Date(b.created_at) - new Date(a.created_at))[0];
        const ticker = latestBid
            ? `${Store.maskName(Store.getUser(latestBid.user_id)?.name)} baru saja mengajukan penawaran ${UI.formatRupiah(latestBid.amount)} pada "${Store.state.auctions.find((a) => a.id === latestBid.auction_id)?.title || 'Lot'}"`
            : 'Selamat datang di MyBidder.ID — Pantau dan ikuti lelang online real-time terpercaya';

        DOM.setText(DOM.byId('landing-ticker-text'), ticker);

        const stats = { active: live.length, bids: Store.state.bids.filter((b) => b.status === 'valid').length, settled: closed.length, total: Store.state.auctions.length };

        DOM.setHidden(DOM.byId('landing-guest-view'), Boolean(user));
        DOM.setHidden(DOM.byId('landing-user-view'), !user);

        if (!user) {
            DOM.setText(DOM.byId('stat-guest-total'), String(stats.total));
            DOM.setText(DOM.byId('stat-guest-bids'), String(stats.bids));
            DOM.setText(DOM.byId('stat-guest-settled'), String(stats.settled));

            const featured = live[0] || closed[0];
            DOM.setHidden(DOM.byId('landing-featured-wrap'), !featured);
            if (featured) {
                DOM.byId('landing-featured-link').setAttribute('href', `detail.html?slug=${encodeURIComponent(featured.slug)}`);
                DOM.setText(DOM.byId('landing-featured-cat'), Store.getCategory(featured.category_id).name);
                const fImg = DOM.byId('landing-featured-img');
                fImg.src = featured.images[0] || '';
                fImg.alt = featured.title;
                DOM.setText(DOM.byId('landing-featured-title'), featured.title);
                DOM.setText(DOM.byId('landing-featured-ob'), UI.formatRupiah(featured.starting_price));
                DOM.setText(DOM.byId('landing-featured-price'), UI.formatRupiah(featured.current_price));
            }

            renderCardGrid(DOM.byId('landing-preview-grid'), (live.length ? live : closed).slice(0, 3));
        } else {
            const isAdmin = Store.isAdmin(user);
            DOM.setText(DOM.byId('landing-banner-title'), isAdmin ? 'Pemantauan Katalog & Pasar Lelang Aktif' : 'Ringkasan Pasar & Lot Lelang Aktif');
            DOM.setText(DOM.byId('landing-banner-subtitle'), isAdmin ? 'Pantau katalog lelang publik secara real-time atau kelola lot melalui Panel Admin' : 'Pantau pergerakan harga lot secara real-time dan ajukan penawaran');
            DOM.setHidden(DOM.byId('landing-cta-admin'), !isAdmin);
            DOM.setHidden(DOM.byId('landing-cta-user'), isAdmin);

            DOM.setText(DOM.byId('stat-user-active'), String(stats.active));
            DOM.setText(DOM.byId('stat-user-bids'), String(stats.bids));
            DOM.setText(DOM.byId('stat-user-settled'), String(stats.settled));

            const catBar = DOM.byId('landing-cat-bar');
            catBar.replaceChildren();
            const addPill = (label, href, isActive) => {
                const pill = DOM.clone('tpl-cat-pill');
                if (!pill) return;
                pill.textContent = label;
                pill.setAttribute('href', href);
                pill.classList.add(isActive ? 'btn-dark' : 'btn-light');
                catBar.appendChild(pill);
            };
            addPill('Semua kategori', 'index.html', selCat === 'all');
            Store.state.categories.forEach((c) => addPill(c.name, `index.html#?category=${encodeURIComponent(c.slug)}`, selCat === c.slug));

            const filterFn = (a) => selCat === 'all' || Store.getCategory(a.category_id).slug === selCat;
            const liveFiltered = live.filter(filterFn).slice(0, 6);
            renderCardGrid(DOM.byId('landing-live-grid'), liveFiltered);
            DOM.setHidden(DOM.byId('landing-live-empty'), liveFiltered.length > 0);
            renderCardGrid(DOM.byId('landing-closed-grid'), closed.filter(filterFn).slice(0, 6));
        }
    }

    function renderCatalog(q) {
        Store.closeEnded();
        const tab = q.tab || 'live';
        const category = q.category || '';
        const sort = q.sort || 'ending_soon';
        const search = (q.search || '').trim();

        hydrateNavbar({ category: category || 'all', search });

        let list = Store.state.auctions.filter((a) => a.status !== 'draft');
        if (tab === 'live') list = list.filter((a) => Store.isLive(a));
        else if (tab === 'upcoming') list = list.filter((a) => Store.isUpcoming(a));
        else if (tab === 'ended') list = list.filter((a) => Store.hasEnded(a));

        if (category) {
            const c = Store.state.categories.find((x) => x.slug === category);
            if (c) list = list.filter((a) => a.category_id === c.id);
        }
        if (search) list = list.filter((a) => a.title.toLowerCase().includes(search.toLowerCase()));

        if (sort === 'ending_soon') list.sort((a, b) => new Date(a.end_time) - new Date(b.end_time));
        else if (sort === 'latest') list.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        else if (sort === 'price_asc') list.sort((a, b) => a.current_price - b.current_price);
        else if (sort === 'price_desc') list.sort((a, b) => b.current_price - a.current_price);

        const paged = UI.paginate(list, parseInt(q.page || '1', 10), 6);
        const url = (p) => UI.pageUrl('katalog.html', { tab, category, sort, search, page: 1, ...p });

        document.querySelectorAll('[data-catalog-tab]').forEach((el) => {
            const id = el.getAttribute('data-catalog-tab');
            el.setAttribute('href', url({ tab: id }));
            const active = tab === id;
            DOM.swapClasses(el, active ? ['btn-light'] : ['btn-dark'], active ? ['btn-dark'] : ['btn-light']);
        });

        const sortSelect = DOM.byId('catalog-sort-select');
        if (sortSelect) sortSelect.value = sort;

        const catBar = DOM.byId('catalog-cat-bar');
        catBar.replaceChildren();
        const addCatPill = (label, href, isActive) => {
            const pill = DOM.clone('tpl-cat-pill');
            if (!pill) return;
            pill.textContent = label;
            pill.setAttribute('href', href);
            pill.classList.add(isActive ? 'btn-dark' : 'btn-light');
            catBar.appendChild(pill);
        };
        addCatPill('Semua kategori', url({ category: '' }), !category);
        Store.state.categories.forEach((c) => {
            const liveCnt = Store.state.auctions.filter((a) => a.category_id === c.id && Store.isLive(a)).length;
            addCatPill(`${c.name} (${liveCnt})`, url({ category: category === c.slug ? '' : c.slug }), category === c.slug);
        });

        const grid = DOM.byId('catalog-grid');
        renderCardGrid(grid, paged.items);
        DOM.setHidden(grid, paged.items.length === 0);
        DOM.setHidden(DOM.byId('catalog-empty'), paged.items.length > 0);

        DOM.setHidden(DOM.byId('catalog-pagination-wrap'), paged.total <= 0);
        UI.renderPagination(DOM.byId('catalog-pagination'), paged, (p) => url({ page: p }));
    }

    function renderDetail(q) {
        Store.closeEnded();
        hydrateNavbar();

        const a = Store.state.auctions.find((x) => x.slug === q.slug) || Store.state.auctions[0];
        if (!a) return;

        const user = Store.getCurrentUser();
        const isAdmin = Store.isAdmin(user);
        const cat = Store.getCategory(a.category_id);
        const isLive = Store.isLive(a);
        const bids = Store.getValidBids(a.id);
        const top = bids[0] || null;
        const nextMin = top ? top.amount + a.min_increment : a.starting_price;
        const quickOn = window.__quickBidEnabled !== false;

        DOM.setText(DOM.byId('detail-breadcrumb-title'), a.title);
        const img = DOM.byId('detail-image');
        img.src = a.images[0] || '';
        img.alt = a.title;
        DOM.setText(DOM.byId('detail-description'), a.description);
        DOM.setText(DOM.byId('detail-category'), cat.name);

        const countdownEl = DOM.byId('detail-countdown');
        if (isLive) {
            countdownEl.setAttribute('data-countdown', a.end_time);
            countdownEl.textContent = UI.formatCountdown(a.end_time);
        } else {
            countdownEl.removeAttribute('data-countdown');
            countdownEl.textContent = '00:00:00';
        }

        DOM.setText(DOM.byId('detail-title'), a.title);
        DOM.setText(DOM.byId('detail-current-price'), UI.formatRupiah(a.current_price));
        DOM.setText(DOM.byId('detail-starting-price'), UI.formatRupiah(a.starting_price));
        DOM.setText(DOM.byId('detail-min-increment'), `+${UI.formatRupiah(a.min_increment)}`);

        const panelAdmin = DOM.byId('detail-panel-admin');
        const panelBid = DOM.byId('place-bid-form');
        const panelGuest = DOM.byId('detail-panel-guest');
        const panelClosed = DOM.byId('detail-panel-closed');

        DOM.setHidden(panelAdmin, !(isLive && user && isAdmin));
        DOM.setHidden(panelBid, !(isLive && user && !isAdmin));
        DOM.setHidden(panelGuest, !(isLive && !user));
        DOM.setHidden(panelClosed, isLive);

        if (isLive && user && !isAdmin) {
            panelBid.setAttribute('data-auction-id', String(a.id));

            const toggleBtn = DOM.byId('toggle-quick-bid');
            toggleBtn.textContent = quickOn ? 'ON' : 'OFF';
            DOM.swapClasses(toggleBtn, quickOn ? ['btn-secondary'] : ['btn-dark'], quickOn ? ['btn-dark'] : ['btn-secondary']);
            DOM.setHidden(DOM.byId('quick-bid-buttons'), !quickOn);

            panelBid.querySelectorAll('[data-quick-fixed]').forEach((btn) => {
                const delta = Number(btn.getAttribute('data-quick-fixed'));
                btn.setAttribute('data-quick-add', String(a.current_price + delta));
            });
            panelBid.querySelectorAll('[data-quick-pct]').forEach((btn) => {
                const pct = Number(btn.getAttribute('data-quick-pct'));
                const val = Math.max(nextMin, a.current_price + Math.ceil((a.current_price * pct) / 100));
                btn.setAttribute('data-quick-add', String(val));
            });

            DOM.setText(DOM.byId('bid-min-label'), `Nominal penawaran Anda (Min. ${UI.formatRupiah(nextMin)})`);
            const bidInput = DOM.byId('bid-amount-input');
            bidInput.min = String(nextMin);
            bidInput.value = String(nextMin);

            const buyNowBtn = DOM.byId('buy-now-btn');
            DOM.setHidden(buyNowBtn, !a.buy_now_price);
            if (a.buy_now_price) {
                buyNowBtn.setAttribute('data-auction-id', String(a.id));
                buyNowBtn.setAttribute('data-price', String(a.buy_now_price));
                DOM.setText(DOM.byId('buy-now-price-text'), UI.formatRupiah(a.buy_now_price));
            }
        } else if (!isLive) {
            DOM.setText(DOM.byId('detail-winner-name'), a.winner_id ? Store.maskName(Store.getUser(a.winner_id)?.name) : 'Belum ada pemenang');
        }

        DOM.setText(DOM.byId('detail-bids-count'), `${bids.length} tawaran sah`);
        const bidsList = DOM.byId('detail-bids-list');
        bidsList.replaceChildren();
        DOM.setHidden(DOM.byId('detail-bids-empty'), bids.length > 0);
        bids.forEach((b, i) => {
            const row = DOM.clone('tpl-bid-history-item');
            if (!row) return;
            if (i === 0) row.classList.add('bg-emerald-soft-40');
            DOM.setText(row.querySelector('[data-bid-user]'), Store.maskName(Store.getUser(b.user_id)?.name));
            DOM.setHidden(row.querySelector('[data-bid-top-badge]'), i !== 0);
            DOM.setText(row.querySelector('[data-bid-time]'), UI.formatDateTime(b.created_at));
            DOM.setText(row.querySelector('[data-bid-amount]'), UI.formatRupiah(b.amount));
            bidsList.appendChild(row);
        });
    }

    function renderMyBids(q) {
        const u = Store.getCurrentUser();
        if (!u) { window.location.href = 'login.html'; return; }
        hydrateNavbar();

        const ids = [...new Set(Store.state.bids.filter((b) => b.user_id === u.id).map((b) => b.auction_id))];
        const paged = UI.paginate(ids.map((id) => Store.state.auctions.find((a) => a.id === id)).filter(Boolean), parseInt(q.page || '1', 10), 6);

        const tbody = DOM.byId('my-bids-tbody');
        tbody.replaceChildren();
        DOM.setHidden(DOM.byId('my-bids-empty'), paged.items.length > 0);

        paged.items.forEach((a) => {
            const row = DOM.clone('tpl-my-bid-row');
            if (!row) return;
            const myMax = Math.max(...Store.state.bids.filter((b) => b.auction_id === a.id && b.user_id === u.id && b.status === 'valid').map((b) => b.amount), 0);
            DOM.setText(row.querySelector('[data-col-title]'), a.title);
            DOM.setText(row.querySelector('[data-col-my-bid]'), UI.formatRupiah(myMax));
            DOM.setText(row.querySelector('[data-col-top-bid]'), UI.formatRupiah(a.current_price));
            row.querySelector('[data-col-link]').setAttribute('href', `detail.html?slug=${encodeURIComponent(a.slug)}`);
            tbody.appendChild(row);
        });

        UI.renderPagination(DOM.byId('my-bids-pagination'), paged, (p) => `tawaran-saya.html#?page=${p}`);
    }

    function renderMyWins(q) {
        Store.closeEnded();
        const u = Store.getCurrentUser();
        if (!u) { window.location.href = 'login.html'; return; }
        hydrateNavbar();

        const paged = UI.paginate(Store.state.auctions.filter((a) => a.winner_id === u.id), parseInt(q.page || '1', 10), 6);
        const listEl = DOM.byId('my-wins-list');
        listEl.replaceChildren();
        DOM.setHidden(listEl, paged.items.length === 0);
        DOM.setHidden(DOM.byId('my-wins-empty'), paged.items.length > 0);

        paged.items.forEach((a) => {
            const card = DOM.clone('tpl-win-card');
            if (!card) return;
            const p = Store.getPayment(a.id);
            const v = a.winner_verification_status || 'unsubmitted';

            const img = card.querySelector('[data-win-img]');
            img.src = a.images[0] || '';
            img.alt = a.title;

            DOM.setText(card.querySelector('[data-win-invoice]'), Store.getInvoice(a));
            DOM.setText(card.querySelector('[data-win-title]'), a.title);
            DOM.setText(card.querySelector('[data-win-price]'), UI.formatRupiah(a.current_price));

            const statusBadge = card.querySelector('[data-win-status]');
            if (p?.status === 'verified') {
                statusBadge.textContent = 'Lunas Terverifikasi';
                statusBadge.classList.add('text-bg-dark');
            } else if (p?.status === 'pending_verification') {
                statusBadge.textContent = 'Menunggu Validasi Bukti';
                statusBadge.classList.add('bg-amber-soft', 'text-amber-dark', 'border', 'border-amber-soft');
            } else if (v === 'approved') {
                statusBadge.textContent = 'Data terverifikasi — Siap bayar';
                statusBadge.classList.add('bg-emerald-soft', 'text-emerald-dark', 'border', 'border-emerald-soft');
            } else if (v === 'pending') {
                statusBadge.textContent = 'Menunggu verifikasi Admin (1x24 jam)';
                statusBadge.classList.add('bg-amber-soft', 'text-amber-dark', 'border', 'border-amber-soft');
            } else if (v === 'rejected') {
                statusBadge.textContent = `Perlu perbaikan: ${a.winner_verification_note || ''}`;
                statusBadge.classList.add('bg-danger-soft', 'text-danger', 'border', 'border-danger-soft');
            } else {
                statusBadge.textContent = 'Belum isi formulir data & alamat';
                statusBadge.classList.add('bg-light', 'text-secondary', 'border');
            }

            const trackBadge = card.querySelector('[data-win-tracking]');
            if (p?.tracking_number) {
                trackBadge.textContent = `Resi ${p.courier_name}: ${p.tracking_number}`;
                DOM.setHidden(trackBadge, false);
            }

            const btnVerif = card.querySelector('[data-open-verif-form]');
            const btnPay = card.querySelector('[data-open-pay-form]');
            if (v === 'unsubmitted' || v === 'rejected') {
                btnVerif.setAttribute('data-open-verif-form', String(a.id));
                DOM.setHidden(btnVerif, false);
            } else if (v === 'approved' && (!p || p.status === 'rejected')) {
                btnPay.setAttribute('data-open-pay-form', String(a.id));
                DOM.setHidden(btnPay, false);
            }

            listEl.appendChild(card);
        });

        DOM.setHidden(DOM.byId('my-wins-pagination-wrap'), paged.total <= 0);
        UI.renderPagination(DOM.byId('my-wins-pagination'), paged, (p) => `kemenangan.html#?page=${p}`);
    }

    function renderNotifications(q) {
        const u = Store.getCurrentUser();
        if (!u) { window.location.href = 'login.html'; return; }
        hydrateNavbar();

        const paged = UI.paginate(Store.state.notifications.filter((n) => n.user_id === u.id), parseInt(q.page || '1', 10), 6);
        const listEl = DOM.byId('notif-page-list');
        listEl.replaceChildren();
        DOM.setHidden(DOM.byId('notif-page-empty'), paged.items.length > 0);

        paged.items.forEach((n) => {
            const item = DOM.clone('tpl-notif-page-item');
            if (!item) return;
            item.setAttribute('href', n.url);
            item.setAttribute('data-read-notif', String(n.id));
            if (!n.is_read) item.classList.add('bg-amber-soft-40');
            DOM.setText(item.querySelector('[data-notif-title]'), n.title);
            DOM.setText(item.querySelector('[data-notif-time]'), UI.formatDateTime(n.created_at));
            DOM.setText(item.querySelector('[data-notif-message]'), n.message);
            listEl.appendChild(item);
        });

        UI.renderPagination(DOM.byId('notif-page-pagination'), paged, (p) => `notifikasi.html#?page=${p}`);
    }

    function renderAdmin(sub, q) {
        const user = Store.getCurrentUser();
        if (!Store.isAdmin(user)) { window.location.href = 'login.html'; return; }
        Store.closeEnded();

        const section = sub || 'dashboard';
        DOM.setText(DOM.byId('admin-user-name'), user.name);

        document.querySelectorAll('[data-admin-nav]').forEach((el) => {
            const id = el.getAttribute('data-admin-nav');
            el.classList.toggle('active', section.startsWith(id));
        });

        document.querySelectorAll('[data-admin-nav-mobile]').forEach((el) => {
            const id = el.getAttribute('data-admin-nav-mobile');
            const active = section.startsWith(id);
            DOM.swapClasses(el, active ? ['btn-light'] : ['btn-dark'], active ? ['btn-dark'] : ['btn-light']);
        });

        const activePanelKey = (section === 'auctions-create' || section === 'auctions-edit') ? 'auction-form' : section;
        document.querySelectorAll('[data-admin-section]').forEach((sec) => {
            DOM.setHidden(sec, sec.getAttribute('data-admin-section') !== activePanelKey);
        });

        let title = 'Ringkasan Eksekutif & Statistik';

        if (section === 'dashboard') {
            const auctions = Store.state.auctions;
            const bids = Store.state.bids.filter((b) => b.status === 'valid').slice().sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
            const pendingPay = Store.state.payments.filter((p) => p.status === 'pending_verification');
            const revenue = Store.state.payments.filter((p) => p.status === 'verified').reduce((s, p) => s + p.amount, 0);
            const activeCnt = auctions.filter((a) => Store.isLive(a)).length;
            const conv = auctions.length ? Math.round((auctions.filter((a) => a.winner_id).length / auctions.length) * 100) : 0;
            const bp = UI.paginate(bids, parseInt(q.bp || '1', 10), 6);

            DOM.setText(DOM.byId('admin-stat-auctions'), String(auctions.length));
            DOM.setText(DOM.byId('admin-stat-active'), `${activeCnt} sedang berlangsung`);
            DOM.setText(DOM.byId('admin-stat-bids'), String(bids.length));
            DOM.setText(DOM.byId('admin-stat-revenue'), UI.formatRupiah(revenue));
            DOM.setText(DOM.byId('admin-stat-pending-pay'), `${pendingPay.length} menunggu validasi`);
            DOM.setText(DOM.byId('admin-stat-conv'), `${conv}%`);
            DOM.setText(DOM.byId('admin-stat-users'), `${Store.state.users.filter((u) => u.role === 'user').length} penawar terdaftar`);

            const tbody = DOM.byId('admin-dash-bids-tbody');
            tbody.replaceChildren();
            bp.items.forEach((b) => {
                const row = DOM.clone('tpl-admin-dash-bid-row');
                if (!row) return;
                DOM.setText(row.querySelector('[data-col-auction]'), Store.state.auctions.find((x) => x.id === b.auction_id)?.title || '-');
                DOM.setText(row.querySelector('[data-col-user]'), Store.getUser(b.user_id)?.name || '-');
                DOM.setText(row.querySelector('[data-col-amount]'), UI.formatRupiah(b.amount));
                tbody.appendChild(row);
            });
            UI.renderPagination(DOM.byId('admin-dash-bids-pagination'), bp, (p) => `admin.html#dashboard?bp=${p}`);
        } else if (section === 'auctions') {
            title = 'Manajemen Lot Lelang';
            const status = q.status || '';
            const search = (q.search || '').trim();
            let list = Store.state.auctions.slice();
            if (status) list = list.filter((a) => a.status === status);
            if (search) list = list.filter((a) => a.title.toLowerCase().includes(search.toLowerCase()));
            const paged = UI.paginate(list, parseInt(q.page || '1', 10), 6);
            const url = (p) => UI.pageUrl('admin.html', { status, search, page: 1, ...p }, 'auctions');

            DOM.byId('admin-auction-search').value = search;
            DOM.byId('admin-auction-status').value = status;

            const tbody = DOM.byId('admin-auctions-tbody');
            tbody.replaceChildren();
            paged.items.forEach((a) => {
                const row = DOM.clone('tpl-admin-auction-row');
                if (!row) return;
                const img = row.querySelector('[data-col-img]');
                img.src = a.images[0] || '';
                img.alt = a.title;
                DOM.setText(row.querySelector('[data-col-title]'), a.title);
                DOM.setText(row.querySelector('[data-col-cat]'), Store.getCategory(a.category_id).name);
                DOM.setText(row.querySelector('[data-col-price]'), UI.formatRupiah(a.current_price));
                DOM.setText(row.querySelector('[data-col-status]'), a.status);

                if (a.status === 'draft') {
                    const rel = row.querySelector('[data-release-auction]');
                    const edit = row.querySelector('[data-edit-auction]');
                    const del = row.querySelector('[data-delete-auction]');
                    rel.setAttribute('data-release-auction', String(a.id));
                    edit.setAttribute('href', `admin.html#auctions-edit?id=${a.id}`);
                    del.setAttribute('data-delete-auction', String(a.id));
                    DOM.setHidden(rel, false);
                    DOM.setHidden(edit, false);
                    DOM.setHidden(del, false);
                } else if (a.status === 'active') {
                    const cls = row.querySelector('[data-close-auction]');
                    cls.setAttribute('data-close-auction', String(a.id));
                    DOM.setHidden(cls, false);
                } else {
                    DOM.setHidden(row.querySelector('[data-locked-label]'), false);
                }
                tbody.appendChild(row);
            });
            UI.renderPagination(DOM.byId('admin-auctions-pagination'), paged, (p) => url({ page: p }));
        } else if (section === 'auctions-create' || section === 'auctions-edit') {
            const ex = section === 'auctions-edit' ? Store.state.auctions.find((a) => a.id === Number(q.id)) : null;
            title = ex ? 'Edit Lot Lelang' : 'Tambah Lot Lelang';
            DOM.setText(DOM.byId('admin-auction-form-title'), title);

            const form = DOM.byId('admin-auction-form');
            form.setAttribute('data-edit-id', ex ? String(ex.id) : '');

            const catSelect = DOM.byId('admin-auction-category-select');
            catSelect.replaceChildren();
            Store.state.categories.forEach((c) => {
                const opt = document.createElement('option');
                opt.value = String(c.id);
                opt.textContent = c.name;
                if (ex && ex.category_id === c.id) opt.selected = true;
                catSelect.appendChild(opt);
            });

            form.title.value = ex?.title || '';
            form.starting_price.value = String(ex?.starting_price || 1000000);
            form.min_increment.value = String(ex?.min_increment || 100000);
            form.buy_now_price.value = ex?.buy_now_price ? String(ex.buy_now_price) : '';
            form.start_time.value = UI.toLocalDateTimeInput(ex?.start_time || new Date().toISOString());
            form.end_time.value = UI.toLocalDateTimeInput(ex?.end_time || new Date(Date.now() + 24 * HOUR).toISOString());
            form.description.value = ex?.description || '';
            DOM.byId('auction-image-file').value = '';
            DOM.setText(DOM.byId('auction-compress-info'), '');
        } else if (section === 'bids') {
            title = 'Verifikasi & Moderasi Penawaran';
            const search = (q.search || '').trim();
            const status = q.status || '';
            const ds = q.data_status || '';
            const date = q.date || '';

            let list = Store.state.bids.slice().sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
            if (status) list = list.filter((b) => b.status === status);
            if (date) list = list.filter((b) => b.created_at.slice(0, 10) === date);
            if (search) list = list.filter((b) => (Store.getUser(b.user_id)?.name || '').toLowerCase().includes(search.toLowerCase()));
            if (ds) {
                list = list.filter((b) => {
                    const a = Store.state.auctions.find((x) => x.id === b.auction_id);
                    const p = Store.getPayment(b.auction_id);
                    const paid = a?.status === 'settled' || p?.status === 'verified' || p?.status === 'pending_verification';
                    const v = a?.winner_verification_status || 'unsubmitted';
                    return ds === 'paid' ? paid : ds === 'ready_to_pay' ? (!paid && v === 'approved') : ds === 'pending_check' ? v === 'pending' : ds === 'needs_revision' ? v === 'rejected' : (!paid && v === 'unsubmitted');
                });
            }

            const paged = UI.paginate(list, parseInt(q.page || '1', 10), 6);
            const url = (p) => UI.pageUrl('admin.html', { search, status, data_status: ds, date, page: 1, ...p }, 'bids');

            DOM.byId('admin-bids-search').value = search;
            DOM.byId('admin-bids-status').value = status;
            DOM.byId('admin-bids-data-status').value = ds;
            DOM.byId('admin-bids-date').value = date;

            const resetLink = DOM.byId('admin-bids-date-reset');
            resetLink.setAttribute('href', url({ date: '' }));
            DOM.setHidden(resetLink, !date);

            const tbody = DOM.byId('admin-bids-tbody');
            tbody.replaceChildren();
            DOM.setHidden(DOM.byId('admin-bids-empty'), paged.items.length > 0);

            paged.items.forEach((b) => {
                const row = DOM.clone('tpl-admin-bid-row');
                if (!row) return;
                const u = Store.getUser(b.user_id);
                const a = Store.state.auctions.find((x) => x.id === b.auction_id);
                const p = Store.getPayment(b.auction_id);
                const v = a?.winner_verification_status || 'unsubmitted';
                const st = (a?.status === 'settled' || p?.status === 'verified')
                    ? 'Sudah bayar (Lunas)'
                    : p?.status === 'pending_verification'
                        ? 'Sudah bayar (Cek bukti)'
                        : v === 'approved'
                            ? 'Siap bayar (Terverifikasi)'
                            : v === 'pending'
                                ? 'Form masuk — Perlu dicek'
                                : v === 'rejected'
                                    ? 'Menunggu perbaikan data'
                                    : 'Belum isi form';

                DOM.setText(row.querySelector('[data-col-user]'), u?.name || '-');
                DOM.setText(row.querySelector('[data-col-email]'), u?.email || '');
                DOM.setText(row.querySelector('[data-col-auction]'), a?.title || '-');
                DOM.setText(row.querySelector('[data-col-amount]'), UI.formatRupiah(b.amount));
                DOM.setText(row.querySelector('[data-col-bid-status]'), b.status === 'valid' ? 'Sah' : 'Dibatalkan');
                DOM.setText(row.querySelector('[data-col-data-status]'), st);
                row.querySelector('[data-open-bid-menu]').setAttribute('data-open-bid-menu', String(b.id));
                tbody.appendChild(row);
            });
            UI.renderPagination(DOM.byId('admin-bids-pagination'), paged, (p) => url({ page: p }));
        } else if (section === 'payments') {
            title = 'Validasi Pembayaran & Pengiriman';
            const paged = UI.paginate(Store.state.payments, parseInt(q.page || '1', 10), 6);
            const tbody = DOM.byId('admin-payments-tbody');
            tbody.replaceChildren();
            DOM.setHidden(DOM.byId('admin-payments-empty'), paged.items.length > 0);

            paged.items.forEach((p) => {
                const row = DOM.clone('tpl-admin-pay-row');
                if (!row) return;
                DOM.setText(row.querySelector('[data-col-user]'), Store.getUser(p.user_id)?.name || '-');
                DOM.setText(row.querySelector('[data-col-auction]'), Store.state.auctions.find((x) => x.id === p.auction_id)?.title || '-');
                DOM.setText(row.querySelector('[data-col-amount]'), UI.formatRupiah(p.amount));
                DOM.setText(row.querySelector('[data-col-status]'), p.status);

                if (p.status === 'pending_verification') {
                    const btnVerify = row.querySelector('[data-pay-verify]');
                    const btnReject = row.querySelector('[data-pay-reject]');
                    btnVerify.setAttribute('data-pay-verify', String(p.id));
                    btnReject.setAttribute('data-pay-reject', String(p.id));
                    DOM.setHidden(btnVerify, false);
                    DOM.setHidden(btnReject, false);
                } else if (p.status === 'verified') {
                    const btnShip = row.querySelector('[data-pay-ship]');
                    btnShip.setAttribute('data-pay-ship', String(p.id));
                    btnShip.textContent = p.tracking_number ? `Resi: ${p.tracking_number}` : 'Input Resi';
                    DOM.setHidden(btnShip, false);
                }
                tbody.appendChild(row);
            });
            UI.renderPagination(DOM.byId('admin-payments-pagination'), paged, (p) => `admin.html#payments?page=${p}`);
        } else if (section === 'categories') {
            title = 'Manajemen Kategori Lelang';
            const paged = UI.paginate(Store.state.categories, parseInt(q.page || '1', 10), 6);
            const tbody = DOM.byId('admin-cats-tbody');
            tbody.replaceChildren();
            paged.items.forEach((c) => {
                const row = DOM.clone('tpl-admin-cat-row');
                if (!row) return;
                DOM.setText(row.querySelector('[data-col-name]'), c.name);
                row.querySelector('[data-delete-cat]').setAttribute('data-delete-cat', String(c.id));
                tbody.appendChild(row);
            });
            UI.renderPagination(DOM.byId('admin-cats-pagination'), paged, (p) => `admin.html#categories?page=${p}`);
        } else if (section === 'users') {
            title = 'Manajemen User';
            const paged = UI.paginate(Store.state.users, parseInt(q.page || '1', 10), 6);
            const tbody = DOM.byId('admin-users-tbody');
            tbody.replaceChildren();
            paged.items.forEach((u) => {
                const row = DOM.clone('tpl-admin-user-row');
                if (!row) return;
                DOM.setText(row.querySelector('[data-col-name]'), u.name);
                DOM.setText(row.querySelector('[data-col-email]'), u.email);
                DOM.setText(row.querySelector('[data-col-role]'), u.role);
                DOM.setText(row.querySelector('[data-col-status]'), u.status);

                if (u.role !== 'admin') {
                    const btn = row.querySelector('[data-toggle-user]');
                    btn.setAttribute('data-toggle-user', String(u.id));
                    btn.textContent = u.status === 'active' ? 'Tangguhkan' : 'Aktifkan';
                    DOM.setHidden(btn, false);
                } else {
                    DOM.setHidden(row.querySelector('[data-admin-dash]'), false);
                }
                tbody.appendChild(row);
            });
            UI.renderPagination(DOM.byId('admin-users-pagination'), paged, (p) => `admin.html#users?page=${p}`);
        } else if (section === 'reports') {
            title = 'Laporan & Statistik';
            const paged = UI.paginate(Store.state.auctions, parseInt(q.page || '1', 10), 6);
            const tbody = DOM.byId('admin-reports-tbody');
            tbody.replaceChildren();
            paged.items.forEach((a) => {
                const row = DOM.clone('tpl-admin-report-row');
                if (!row) return;
                DOM.setText(row.querySelector('[data-col-title]'), a.title);
                DOM.setText(row.querySelector('[data-col-price]'), UI.formatRupiah(a.current_price));
                DOM.setText(row.querySelector('[data-col-status]'), a.status);
                tbody.appendChild(row);
            });
            UI.renderPagination(DOM.byId('admin-reports-pagination'), paged, (p) => `admin.html#reports?page=${p}`);
        }

        DOM.setText(DOM.byId('admin-page-title'), title);
    }

    let uploadedImg = null;

    function getContext() {
        const search = Object.fromEntries(new URLSearchParams(location.search || ''));
        const raw = (location.hash || '').replace(/^#/, '');
        const [sub, qs] = raw.split('?');
        return {
            page: document.body.dataset.page || 'landing',
            sub: sub || '',
            query: { ...search, ...Object.fromEntries(new URLSearchParams(qs || '')) },
        };
    }

    function render() {
        updateYears();
        const { page, sub, query } = getContext();
        if (page === 'landing') renderLanding(query);
        else if (page === 'catalog') renderCatalog(query);
        else if (page === 'detail') renderDetail(query);
        else if (page === 'my-bids') renderMyBids(query);
        else if (page === 'my-wins') renderMyWins(query);
        else if (page === 'notifications') renderNotifications(query);
        else if (page === 'admin') renderAdmin(sub, query);
    }

    document.addEventListener('click', (e) => {
        if (e.target.hasAttribute('data-modal-backdrop') || e.target.closest('[data-close-modal]')) {
            UI.closeModal();
            return;
        }

        const tg = e.target.closest('[data-toggle]');
        if (tg) {
            const id = tg.getAttribute('data-toggle');
            ['nav-cat-menu', 'nav-notif-menu', 'nav-profile-menu'].forEach((m) => {
                if (m !== id) DOM.byId(m)?.classList.add('d-none');
            });
            DOM.byId(id)?.classList.toggle('d-none');
            return;
        }

        if (!e.target.closest('#nav-cat-menu') && !e.target.closest('#nav-notif-menu') && !e.target.closest('#nav-profile-menu')) {
            ['nav-cat-menu', 'nav-notif-menu', 'nav-profile-menu'].forEach((m) => DOM.byId(m)?.classList.add('d-none'));
        }

        const rn = e.target.closest('[data-read-notif]');
        if (rn) {
            const n = Store.state.notifications.find((x) => x.id === Number(rn.getAttribute('data-read-notif')));
            if (n) {
                n.is_read = true;
                localStorage.setItem(STORAGE_KEY, JSON.stringify(Store.state));
            }
        }

        const act = e.target.closest('[data-action]');
        if (act) {
            const actionName = act.getAttribute('data-action');
            if (actionName === 'logout') {
                Store.logout();
                window.location.href = 'index.html';
            } else if (actionName === 'mark-all-read') {
                const u = Store.getCurrentUser();
                Store.state.notifications.forEach((n) => { if (n.user_id === u?.id) n.is_read = true; });
                Store.save();
            } else if (actionName === 'print-report') {
                window.print();
            }
            return;
        }

        if (e.target.closest('#toggle-quick-bid')) {
            window.__quickBidEnabled = window.__quickBidEnabled === false;
            render();
            return;
        }

        const qa = e.target.closest('[data-quick-add]');
        if (qa) {
            const inp = DOM.byId('bid-amount-input');
            if (inp) inp.value = qa.getAttribute('data-quick-add');
            return;
        }

        const bn = e.target.closest('#buy-now-btn');
        if (bn) {
            DOM.setText(DOM.byId('modal-buy-now-price'), UI.formatRupiah(bn.getAttribute('data-price')));
            DOM.byId('confirm-buy-now').setAttribute('data-id', bn.getAttribute('data-auction-id'));
            UI.openModal('modal-buy-now');
            return;
        }

        const cbn = e.target.closest('#confirm-buy-now');
        if (cbn) {
            const r = Store.placeBid(cbn.getAttribute('data-id'), 0, true);
            UI.closeModal();
            UI.toast(r.ok ? 'Berhasil' : 'Gagal', r.ok ? r.message : r.error, r.ok ? 'success' : 'error');
            return;
        }

        const vf = e.target.closest('[data-open-verif-form]');
        if (vf) {
            const a = Store.state.auctions.find((x) => x.id === Number(vf.getAttribute('data-open-verif-form')));
            const u = Store.getCurrentUser();
            if (!a) return;
            const form = DOM.byId('winner-verif-form');
            form.setAttribute('data-id', String(a.id));
            form.full_name.value = a.winner_full_name || u?.name || '';
            form.phone.value = a.winner_phone || u?.phone || '';
            form.address.value = a.winner_address || '';
            form.postal_code.value = a.winner_postal_code || '';
            form.address_detail.value = a.winner_address_detail || '';
            form.notes.value = a.winner_notes || '';
            UI.openModal('modal-winner-verif');
            return;
        }

        const pf = e.target.closest('[data-open-pay-form]');
        if (pf) {
            const a = Store.state.auctions.find((x) => x.id === Number(pf.getAttribute('data-open-pay-form')));
            if (!a) return;
            DOM.setText(DOM.byId('modal-pay-amount'), UI.formatRupiah(a.current_price));
            const form = DOM.byId('winner-pay-form');
            form.reset();
            form.setAttribute('data-id', String(a.id));
            UI.openModal('modal-winner-pay');
            return;
        }

        const rel = e.target.closest('[data-release-auction]');
        if (rel) {
            const a = Store.state.auctions.find((x) => x.id === Number(rel.getAttribute('data-release-auction')));
            if (!a) return;
            DOM.setText(DOM.byId('modal-release-title'), a.title);
            DOM.setText(DOM.byId('modal-release-ob'), `OB: ${UI.formatRupiah(a.starting_price)}`);
            DOM.setText(DOM.byId('modal-release-desc'), a.description);
            DOM.byId('modal-release-edit-link').setAttribute('href', `admin.html#auctions-edit?id=${a.id}`);
            DOM.byId('modal-confirm-release-btn').setAttribute('data-confirm-release', String(a.id));
            UI.openModal('modal-release-auction');
            return;
        }

        const crel = e.target.closest('[data-confirm-release]');
        if (crel) {
            Store.publishAuction(crel.getAttribute('data-confirm-release'));
            UI.closeModal();
            UI.toast('Dirilis', 'Lot kini berstatus Live.');
            return;
        }

        const delA = e.target.closest('[data-delete-auction]');
        if (delA) {
            const r = Store.deleteAuction(delA.getAttribute('data-delete-auction'));
            UI.toast(r.ok ? 'Dihapus' : 'Gagal', r.ok ? 'Lot draft dihapus.' : r.error, r.ok ? 'success' : 'error');
            return;
        }

        const clsA = e.target.closest('[data-close-auction]');
        if (clsA) {
            Store.closeAuction(clsA.getAttribute('data-close-auction'));
            UI.toast('Ditutup', 'Sesi ditutup & pemenang ditetapkan.');
            return;
        }

        const bm = e.target.closest('[data-open-bid-menu]');
        if (bm) {
            const b = Store.state.bids.find((x) => x.id === Number(bm.getAttribute('data-open-bid-menu')));
            if (!b) return;
            const u = Store.getUser(b.user_id);
            const a = Store.state.auctions.find((x) => x.id === b.auction_id);
            DOM.setText(DOM.byId('modal-bid-menu-user'), u?.name || '-');
            DOM.setText(DOM.byId('modal-bid-menu-subtitle'), `${a?.title || ''} — ${UI.formatRupiah(b.amount)}`);

            const isValid = b.status === 'valid';
            DOM.setHidden(DOM.byId('modal-bid-actions-valid'), !isValid);
            DOM.setHidden(DOM.byId('modal-bid-actions-disqualified'), isValid);
            DOM.byId('modal-btn-check-bid').setAttribute('data-open-check-bid', String(b.id));
            DOM.byId('modal-btn-set-winner').setAttribute('data-set-winner', String(b.id));
            DOM.byId('modal-btn-disqualify-bid').setAttribute('data-disqualify-bid', String(b.id));
            DOM.byId('modal-btn-restore-bid').setAttribute('data-restore-bid', String(b.id));
            UI.openModal('modal-bid-menu');
            return;
        }

        const cb = e.target.closest('[data-open-check-bid]');
        if (cb) {
            const b = Store.state.bids.find((x) => x.id === Number(cb.getAttribute('data-open-check-bid')));
            const u = Store.getUser(b?.user_id);
            const a = Store.state.auctions.find((x) => x.id === b?.auction_id);
            if (!b || !a) return;

            DOM.setText(DOM.byId('modal-check-name'), a.winner_full_name || u?.name || '-');
            DOM.setText(DOM.byId('modal-check-phone'), a.winner_phone || u?.phone || '-');
            DOM.setText(DOM.byId('modal-check-address'), a.winner_address || '(Belum diisi)');
            DOM.setText(DOM.byId('modal-check-postal'), a.winner_postal_code || '-');
            DOM.setText(DOM.byId('modal-check-detail'), a.winner_address_detail || '-');
            DOM.byId('admin-verif-note-input').value = a.winner_verification_note || '';
            DOM.byId('modal-btn-verif-reject').setAttribute('data-bid-id', String(b.id));
            DOM.byId('modal-btn-verif-approve').setAttribute('data-bid-id', String(b.id));
            UI.openModal('modal-check-bid');
            return;
        }

        const va = e.target.closest('[data-verify-bid-action]');
        if (va) {
            Store.verifyBidder(va.getAttribute('data-bid-id'), va.getAttribute('data-verify-bid-action'), DOM.byId('admin-verif-note-input')?.value || '');
            UI.closeModal();
            UI.toast('Diperbarui', 'Status verifikasi diperbarui.');
            return;
        }

        const sw = e.target.closest('[data-set-winner]');
        if (sw) {
            Store.setWinner(sw.getAttribute('data-set-winner'));
            UI.closeModal();
            UI.toast('Pemenang Ditetapkan', 'Invoice & notifikasi dikirim.');
            return;
        }

        const dq = e.target.closest('[data-disqualify-bid]');
        if (dq) {
            Store.disqualifyBid(dq.getAttribute('data-disqualify-bid'), 'Didiskualifikasi Administrator');
            UI.closeModal();
            UI.toast('Dibatalkan', 'Penawaran dibatalkan.');
            return;
        }

        const rs = e.target.closest('[data-restore-bid]');
        if (rs) {
            Store.restoreBid(rs.getAttribute('data-restore-bid'));
            UI.closeModal();
            UI.toast('Dipulihkan', 'Penawaran kembali sah.');
            return;
        }

        const pv = e.target.closest('[data-pay-verify]');
        if (pv) {
            Store.validatePay(pv.getAttribute('data-pay-verify'), 'verify');
            UI.toast('Lunas', 'Pembayaran diverifikasi.');
            return;
        }

        const pr = e.target.closest('[data-pay-reject]');
        if (pr) {
            Store.validatePay(pr.getAttribute('data-pay-reject'), 'reject', 'Bukti tidak valid');
            UI.toast('Ditolak', 'Pembayaran ditolak.', 'error');
            return;
        }

        const ps = e.target.closest('[data-pay-ship]');
        if (ps) {
            const pid = ps.getAttribute('data-pay-ship');
            const pay = Store.state.payments.find((x) => x.id === Number(pid));
            const form = DOM.byId('ship-form');
            form.reset();
            form.setAttribute('data-id', String(pid));
            if (pay) {
                form.courier.value = pay.courier_name || '';
                form.tracking.value = pay.tracking_number || '';
            }
            UI.openModal('modal-ship-form');
            return;
        }

        const dc = e.target.closest('[data-delete-cat]');
        if (dc) {
            const r = Store.delCat(dc.getAttribute('data-delete-cat'));
            UI.toast(r.ok ? 'Dihapus' : 'Gagal', r.ok ? 'Kategori dihapus.' : r.error, r.ok ? 'success' : 'error');
            return;
        }

        const tu = e.target.closest('[data-toggle-user]');
        if (tu) {
            Store.toggleUser(tu.getAttribute('data-toggle-user'));
            UI.toast('Diperbarui', 'Status user diperbarui.');
        }
    });

    document.addEventListener('submit', (e) => {
        const f = e.target;
        if (f.id === 'nav-search-form') {
            e.preventDefault();
            window.location.href = UI.pageUrl('katalog.html', { search: DOM.byId('nav-search-input')?.value || '' });
        } else if (f.id === 'login-form') {
            e.preventDefault();
            const r = Store.login(f.email.value, f.password.value);
            if (!r.ok) return UI.toast('Gagal Masuk', r.error, 'error');
            window.location.href = r.user.role === 'admin' ? 'admin.html' : 'index.html';
        } else if (f.id === 'register-form') {
            e.preventDefault();
            if (f.password.value !== f.password_confirmation.value) return UI.toast('Gagal', 'Konfirmasi kata sandi tidak cocok.', 'error');
            const r = Store.register({ name: f.name.value, email: f.email.value, phone: f.phone.value, password: f.password.value });
            if (!r.ok) return UI.toast('Gagal', r.error, 'error');
            window.location.href = 'index.html';
        } else if (f.id === 'place-bid-form') {
            e.preventDefault();
            const r = Store.placeBid(f.getAttribute('data-auction-id'), DOM.byId('bid-amount-input').value, false);
            UI.toast(r.ok ? 'Tercatat' : 'Ditolak', r.ok ? r.message : r.error, r.ok ? 'success' : 'error');
        } else if (f.id === 'winner-verif-form') {
            e.preventDefault();
            const r = Store.submitVerif(f.getAttribute('data-id'), {
                full_name: f.full_name.value,
                phone: f.phone.value,
                address: f.address.value,
                postal_code: f.postal_code.value,
                address_detail: f.address_detail.value,
                notes: f.notes.value,
            });
            UI.closeModal();
            UI.toast(r.ok ? 'Terkirim' : 'Gagal', r.ok ? r.message : r.error, r.ok ? 'success' : 'error');
        } else if (f.id === 'winner-pay-form') {
            e.preventDefault();
            const r = Store.submitPay(f.getAttribute('data-id'), {
                bank_name: f.bank_name.value,
                account_name: f.account_name.value,
                account_number: f.account_number.value,
                proof_image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=600&q=80',
            });
            UI.closeModal();
            UI.toast(r.ok ? 'Terkirim' : 'Gagal', r.ok ? r.message : r.error, r.ok ? 'success' : 'error');
        } else if (f.id === 'admin-auction-form') {
            e.preventDefault();
            const mode = e.submitter?.getAttribute('data-submit-mode') || 'draft';
            Store.saveAuction({
                title: f.title.value,
                category_id: f.category_id.value,
                starting_price: f.starting_price.value,
                min_increment: f.min_increment.value,
                buy_now_price: f.buy_now_price.value,
                start_time: f.start_time.value,
                end_time: f.end_time.value,
                description: f.description.value,
                status: mode,
                images: uploadedImg ? [uploadedImg] : undefined,
            }, f.getAttribute('data-edit-id') || null);
            uploadedImg = null;
            location.hash = '#auctions';
        } else if (f.id === 'admin-cat-form') {
            e.preventDefault();
            Store.addCat(f.name.value, f.description.value);
            f.reset();
            UI.toast('Tersimpan', 'Kategori ditambahkan.');
        } else if (f.id === 'ship-form') {
            e.preventDefault();
            Store.saveShip(f.getAttribute('data-id'), f.courier.value, f.tracking.value);
            UI.closeModal();
            UI.toast('Tersimpan', 'Nomor resi dicatat.');
        }
    });

    document.addEventListener('change', async (e) => {
        const el = e.target;
        const { query } = getContext();
        if (el.id === 'catalog-sort-select') location.hash = UI.pageUrl('katalog.html', { ...query, sort: el.value, page: 1 }).split('#')[1] || '';
        else if (el.id === 'admin-auction-status') location.hash = UI.pageUrl('admin.html', { ...query, status: el.value, page: 1 }, 'auctions').split('#')[1];
        else if (el.id === 'admin-bids-status') location.hash = UI.pageUrl('admin.html', { ...query, status: el.value, page: 1 }, 'bids').split('#')[1];
        else if (el.id === 'admin-bids-data-status') location.hash = UI.pageUrl('admin.html', { ...query, data_status: el.value, page: 1 }, 'bids').split('#')[1];
        else if (el.id === 'admin-bids-date') location.hash = UI.pageUrl('admin.html', { ...query, date: el.value, page: 1 }, 'bids').split('#')[1];
        else if (el.id === 'auction-image-file' && el.files[0]) {
            const origKB = Math.round(el.files[0].size / 1024);
            uploadedImg = await UI.compressToWebP(el.files[0]);
            const newKB = Math.round((uploadedImg.length * 3) / 4 / 1024);
            DOM.setText(DOM.byId('auction-compress-info'), `Terkompresi otomatis ke WebP: ${origKB} KB → ~${newKB} KB`);
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter') return;
        const { query } = getContext();
        if (e.target.id === 'admin-auction-search') location.hash = UI.pageUrl('admin.html', { ...query, search: e.target.value, page: 1 }, 'auctions').split('#')[1];
        else if (e.target.id === 'admin-bids-search') location.hash = UI.pageUrl('admin.html', { ...query, search: e.target.value, page: 1 }, 'bids').split('#')[1];
    });

    setInterval(() => {
        if (Store.closeEnded()) { render(); return; }
        document.querySelectorAll('[data-countdown]').forEach((el) => {
            el.textContent = UI.formatCountdown(el.getAttribute('data-countdown'));
        });
    }, 1000);

    window.addEventListener('hashchange', render);
    render();
})();
