var b = document.getElementById('burger'),
    n = document.getElementById('nav');

b.onclick = function() {
    var o = n.classList.toggle('open');
    b.setAttribute('aria-expanded', o);
};

n.onclick = function(e) {
    if (e.target.tagName == 'A') {
        n.classList.remove('open');
        b.setAttribute('aria-expanded', false);
    }
};

var TR = 'Tari tradisional Melayu',
    PR = 'Properti tari';

var DT = {
    'Jogi': [
        TR,
        'Tari Jogi bermula dari joget yang dibawakan perempuan pada pesta seperti pernikahan di Pulau Panjang, Kota Batam, lalu dinamai Jogi. Pertunjukannya bercerita tentang istri yang ditinggal suami pergi melaut. Sejak 1980-an Jogi dibawakan dari pulau ke pulau untuk mengisi acara pernikahan, tetapi kini jarang dipentaskan.',
        [
            ['Asal', 'Pulau Panjang, Kota Batam'],
            ['Cerita', 'Istri yang ditinggal suami melaut'],
            ['Iringan', 'Dondang dengan rentak inang, lalu tarian dengan rentak joget silat'],
            ['Ciri khas', 'Tanpa hitungan; gerak mengikuti tanda dari musik'],
            ['Status', 'Jarang dipentaskan']
        ]
    ],

    'Inai': [
        TR,
        'Tari Inai di Lingga erat kaitannya dengan perkawinan Melayu. Tari ini biasanya disajikan pada malam Berinai Besar, setelah ijab dan kabul, ketika kedua mempelai bersanding di peterakne (pelaminan) dan diupacarai dengan berinai serta Tepuk Tepung Tawar. Sanggar Sri Kemuning di kampung Panggak Laut, yang dipimpin Mawardi, mempertahankan tari ini secara turun-temurun.',
        [
            ['Fungsi', 'Adat perkawinan: Malam Berinai, Ber-Inai Besar, Tepuk Tepung Tawar'],
            ['Pelestari', 'Sanggar Sri Kemuning, Panggak Laut, Daik Lingga'],
            ['Ciri', 'Adab Islami bagi penari laki-laki dan perempuan'],
            ['Tari kreasi', 'Seri Inai']
        ]
    ],

    'Zapin Penyengat': [
        TR,
        'Tari Zapin Penyengat merupakan tarian tradisional Melayu yang berkembang di Pulau Penyengat, Kepulauan Riau. Dibawa oleh Encik Muhammad Riffin yang berasal dari Sambas, Kalimantan, kemudian dikembangkan di Pulau Penyengat. Setelah Encik Muhammad Riffin wafat, Raja Mahmud melanjutkan pengembangan dan pewarisan tarian tersebut kepada generasi berikutnya. Tari Zapin Penyengat memiliki nuansa Islami dan menonjolkan gerakan kaki serta langkah yang mengikuti irama musik.',
        [
            ['Asal', 'Pulau Penyengat'],
            ['Tokoh', 'Encik Muhammad Riffin dan Raja Ahmad bin Daud'],
            ['Iringan', 'Gambus dan marwas'],
            ['Ragam gerak', '12 ragam gerak, antara lain duduk sembah, alif, titi batang, ayak-ayak'],
            ['Properti', 'Tanpa properti; bernapas Islam']
        ]
    ],

    'Malemang': [
        TR,
        'Malemang berasal dari Desa Penaga, Kabupaten Bintan. Menurut penelitian di Sanggar Dang Merdu, tari ini sudah ada sejak abad ke-12 pada masa Kerajaan Melayu Kota Kara. Dahulu menjadi hiburan para raja, kini menjadi hiburan masyarakat setempat dengan tema riang dan gembira.',
        [
            ['Asal', 'Desa Penaga, Kabupaten Bintan'],
            ['Ragam gerak', 'Lemang, Mak Inang Pulau Kampai, Malemang, dan Tandak'],
            ['Iringan', 'Gendang panjang, biola, bebano, dan gong'],
            ['Pola lantai', 'Garis lurus dan garis lengkung'],
            ['Busana', 'Sepasang baju kurung Melayu']
        ]
    ],

    'Gubang': [
        TR,
        'Gubang adalah tarian tradisional bertopeng dari Kepulauan Anambas, dikenal di Jemaja (Pulau Letung) dan Desa Candi, Palmatak. Masyarakat mempercayainya sebagai tarian bunian. Tari Gubang biasanya ditampilkan dalam acara pernikahan dan kegiatan adat masyarakat. Pertunjukan ini tidak hanya menjadi hiburan, tetapi juga merupakan bagian dari identitas budaya masyarakat setempat.',
        [
            ['Asal', 'Desa Candi, Kecamatan Palmatak, Anambas.'],
            ['Ciri khas', 'Topeng dan kostum sebagai properti utama'],
            ['Musik tradisional', 'Gendang panjang, gong, dan suling bambu.'],
            ['Penari', 'Enam hingga dua puluh orang'],
            ['Sejarah lisan', 'Dibawa suku laut dari Air Sene sekitar 1963'],
            ['Upaya pelestarian', 'Revitalisasi pola lantai dan tata busana']
        ]
    ],

    'Zapin 12 Langkah': [
        TR,
        'Zapin adalah tari Melayu hasil akulturasi budaya Arab dan Melayu. Tarian ini diiringi gambus dan marwas, dengan gerak kaki cepat yang mengikuti rentak tabuhan.',
        [
            ['Fungsi', 'Sajian penghormatan'],
            ['Dipakai dalam', 'Tari persembahan'],
            ['Makna', 'Keramahan dan adat Melayu'],
            ['Dibawa oleh', 'Penari utama']
        ]
    ],

    'Joget Dangkung': [
        TR,
        'Joget Dangkung merupakan kesenian tradisional masyarakat Melayu yang berasal dari Kecamatan Moro, Kabupaten Karimun. Sebelum berkembang di kalangan masyarakat luas, kesenian ini ditampilkan di lingkungan kerajaan Melayu, antara lain dalam acara sunatan, pernikahan, dan hiburan bagi kerabat kerajaan. Pada tahun 1913, Joget Dangkung mulai berkembang di tengah masyarakat Moro.',
        [
            ['Asal', 'Kecamatan Moro, Kabupaten Karimun.'],
            ['Alat musik', 'Gambus, rebana, marwas, akordion, gong'],
            ['Fungsi awal', 'Hiburan di lingkungan kerajaan Melayu.'],
            ['Fungsi kini', 'Tari pergaulan dan hiburan masyarakat.'],
            ['Ciri Pertunjukkan', 'Perpaduan gerak tari, musik, dan nyanyian.'],
            ['Dimainkan oleh', 'Pemusik Penggiring']
        ]
    ],

    'Tupeng Natuna': [
        TR,
        'Tari Tupeng Natuna merupakan tari tradisional rakyat yang berasal dari Desa Kelanga, Kecamatan Bunguran Timur Laut, Kabupaten Natuna. Keunikan tarian ini terletak pada penggunaan berbagai bentuk topeng yang dikenakan oleh penari. Topeng tersebut menggambarkan berbagai karakter manusia dan hewan yang berkaitan dengan kehidupan masyarakat serta cerita hutan Bedung. Selain topeng, tarian ini juga menggunakan properti berupa piring dan selendang yang memiliki makna tersendiri dalam penyajiannya.',
        [
            ['Asal', 'Desa Kelanga, Kecamatan Bunguran Timur Laut, Natuna.'],
            ['Jenis', 'Tari tradisional rakyat.'],
            ['Properti utama', 'Topeng'],
            ['Properti Tambahan', 'Topeng wajah laki-laki, perempuan, hewan seperti beqok, piring, dan selendang.'],
            ['Ciri Khas', 'Penari menggunakan topeng sebagai bagian utama pertunjukan.'],
            ['Makna', 'Menggambarkan kehidupan manusia, hewan, dan lingkungan alam hutan Bedung.']
        ]
    ],

    'Buluh Perindu': [
        TR,
        'Buluh Perindu adalah karya tari kreasi dari Kota Batam, dibuat untuk Parade Tari Kota Batam 2019. Tarian ini mengangkat legenda Pulau Buluh tentang pemburu, pelanduk, hutan bambu, dan Dewi Perindu, dan meraih juara tiga.',
        [
            ['Sifat', 'Tari pergaulan, boleh diikuti banyak orang'],
            ['Iringan', 'Musik joget dengan akordion dan gendang'],
            ['Ciri Gerak', 'Langkah ringan dan ayunan tangan yang riang'],
            ['Biasa tampil di ', 'Hiburan rakyat dan peryaan.']
        ]
    ],

    'Persembahan': [
        TR,
        'Tari Persembahan merupakan tarian tradisional Melayu yang ditampilkan untuk menyambut dan menghormati tamu yang datang. Melalui gerakan yang lembut, sopan, dan penuh makna, tarian ini menjadi bentuk penghormatan tuan rumah kepada tamu. Salah satu ciri utamanya adalah penyajian tepak sirih kepada tamu sebagai simbol penghormatan dan keramahan.',
        [
            ['Jumlah Penari', 'Lima sampai tujuh orang.'],
            ['Properti utama', 'Tepak sirih'],
            ['Ciri gerak', 'Gerakan sembah, duduk bersimpuh, dan gerakan Melayu yang lembut.'],
            ['Busana', 'Kebaya panjang dan kain songket.'],
            ['Makna','Penghormatan, keramahan, dan silaturahmi.']
        ]
    ],

    'Dikir Kepri Bermadah': [
        TR,
        'Dikir Kepri Bermadah adalah pembaruan dari Dikir Barat oleh Sanggar Saidina Ali di Pulau Lengkang, Batam. Pembaruan yang dipelopori Muhammad Mizan bersama Dinas Kebudayaan Kota Batam ini mencapai puncaknya pada 2020, mencakup gerak, pola lantai, lagu, syair, musik, dan kostum.',
        [
            ['Jumlah ragam', '12 ragam gerak'],
            ['Penari', 'Berpasangan'],
            ['Sifat', 'Tari pergaulan yang dinamis'],
            ['Kategori', 'Tradisional Melayu']
        ]
    ],

    'Zapin Melayu': [
        TR,
        'Zapin adalah tari Melayu yang berkembang dari pengaruh budaya Arab yang masuk lewat jalur perdagangan. Geraknya didominasi langkah kaki yang cepat dan lincah, dengan ayunan tangan yang teratur mengikuti irama. Zapin sering dibawakan pada acara adat, penyambutan tamu, dan festival budaya.',
        [
            ['Iringan', 'Gambus, marwas, dan akordion'],
            ['Penari', 'Berpasangan atau berkelompok'],
            ['Ciri gerak', 'Langkah kaki cepat dan berulang dengan pola ragam tertentu.'],
            ['Biasa tampil di', 'Acara adat, pernikahan, festival.']
        ]
    ],

    'Tepak sirih': [
        PR,
        'Tepak sirih merupakan wadah yang digunakan untuk menyajikan perlengkapan makan sirih kepada tamu. Dalam Tari Persembahan, tepak sirih dibawa oleh penari utama dan diserahkan kepada tamu sebagai bentuk penghormatan. Sirih, pinang, kapur, gambir, dan tembakau yang terdapat di dalamnya memiliki makna simbolis dalam budaya Melayu.',
        [
            ['Fungsi', 'Sajian penghormatan kepada tamu'],
            ['Dipakai dalam', 'Penyambutan tamu dan acara adat'],
            ['Makna', 'Keramahan, penghormatan, dan adat Melayu'],
            ['Dibawa oleh', 'Penari utama']
        ]
    ],

    'Selendang & kipas': [
        PR,
        'Selendang dan kipas memperindah ayunan tangan dan menegaskan arah gerak penari. Kain yang berkibar membuat gerak tampak lebih anggun.',
        [
            ['Fungsi', 'Memperindah dan menegaskan gerak'],
            ['Bahan', 'Kain ringan, sering berwarna cerah'],
            ['Dipakai dalam', 'Tari yang memakai selendang, misalnya Tupeng Natuna'],
            ['Dibawa oleh', 'Penari perempuan']
        ]
    ],

    'Topeng': [
        PR,
        'Topeng merupakan properti yang digunakan untuk menggambarkan karakter atau tokoh tertentu dalam pertunjukan tari. Bentuk topeng dapat menggambarkan wajah manusia maupun hewan dengan karakter dan ekspresi yang berbeda. Topeng menjadi salah satu ciri utama dalam beberapa pertunjukan tari tradisional.',
        [
            ['Fungsi', 'Menggambarkan karakter dan tokoh dalam pertunjukan'],
            ['Digunakan dalam', 'Tari Tupeng Natuna dan Tari Gubang'],
            ['Bentuk', 'Topeng wajah laki-laki, perempuan, dan hewan'],
            ['Makna', 'Menggambarkan karakter dan cerita yang disampaikan melalui pertunjukkan']
        ]
    ],

    'Busana Melayu': [
        PR,
        'Busana Melayu merupakan pakaian tradisional yang digunakan oleh penari untuk menunjukkan identitas budaya Melayu. Bentuk dan jenis busana disesuaikan dengan karakter serta kebutuhan masing-masing tarian. Beberapa jenis pakaian yang digunakan dalam pertunjukan tari Melayu antara lain baju kurung, kebaya laboh, teluk belanga, dan kain songket.',
        [
            ['Jenis busana', 'Baju kurung, kebaya laboh, teluk belanga, dan kain songket'],
            ['Digunakan dalam', 'Berbagai pertunjukan tari tradisional Melayu, termasuk Tari Malemang, Tari Persembahan, dan Zapin Penyengat'],
            ['Fungsi', 'Menunjukkan identitas budaya Melayu dan mendukung penampilan penari'],
            ['Pelengkap', 'Aksesori dan penutup kepala sesuai kebutuhan tarian'],
            
        ]
    ],

    'Senjong atau Cawan Bertangkai Lilin': [
        PR,
        'Senjong atau cawan bertangkai lilin merupakan perlengkapan berbentuk wadah yang digunakan dalam penyajian Tari Inai. Perlengkapan ini menjadi bagian dari kelengkapan pertunjukan dan penggunaannya dapat disesuaikan dengan persediaan serta persiapan penyajian tari.',
        [
            ['Fungsi', 'Perlengkapan pendukung penyajian tari'],
            ['Digunakan dalam', 'Tari Inai'],
            ['Bentuk', 'Cawan bertangkai dengan lilin'],
            ['Penggunaan', 'Disesuaikan dengan persediaan dan persiapan pertunjukan']
        ]
    ]
};

var md = document.getElementById('md'),
    last = null,
    grp = [],
    gi = 0,
    shown = 0,
    PHOTO = {
        'Jogi': 'jenis_tari/jogi.png',
        'Inai': 'jenis_tari/inai.png',
        'Zapin Penyengat': 'jenis_tari/zapin penyengat.jpg',
        'Malemang': 'jenis_tari/tari malemang.jpg',
        'Gubang': 'jenis_tari/gubang.jpg',
        'Zapin 12 Langkah': 'jenis_tari/zapin12langkah.png',
        'Joget Dangkung': 'jenis_tari/dangkung.png',
        'Tupeng Natuna': 'jenis_tari/tupeng natuna.jpeg',
        'Buluh Perindu': 'jenis_tari/buluh perindu.jpg',
        'Persembahan': 'jenis_tari/tari persembahan.jpg',
        'Dikir Kepri Bermadah': 'jenis_tari/dikir kepri bermadah.jpg',
        'Zapin Melayu': 'jenis_tari/zapin melayu.jpg',
        'Tepak sirih': 'properti/tepak sirih.jpg',
        'Selendang & kipas': 'properti/kipas dan selendang.png',
        'Topeng': 'properti/tupeng.png',
        'Senjong atau Cawan Bertangkai Lilin': 'properti/senjong.png',
        'Senjong atau cawan bertangkai lilin': 'properti/senjong.png',
        'Busana Melayu': 'properti/busana.png'
    };

var COL = {
    'Tari tradisional Melayu': ['#8B3445', '#4A1420', '#B08D57'],
    'Properti tari': ['#B08D57', '#6D1F2D', '#F6F1E7']
};

var PAL = {
        a: ['#8B3445', '#4A1420', '#B08D57'],
        b: ['#2A0C12', '#6D1F2D', '#C9A56A'],
        c: ['#B08D57', '#6D1F2D', '#F6F1E7'],
        d: ['#C98B8B', '#6D1F2D', '#F6F1E7'],
        e: ['#2F2F2F', '#6D1F2D', '#B08D57'],
        f: ['#B08D57', '#3A1018', '#F6F1E7'],
        g: ['#2F2F2F', '#4A1420', '#C9A56A']
    },
    MO = {
        a: 0,
        b: 1,
        c: 2,
        d: 3,
        e: 4,
        f: 0,
        g: 0
    },
    VR = {
        'Jogi': 'a',
        'Inai': 'b',
        'Zapin Penyengat': 'c',
        'Malemang': 'f',
        'Gubang': 'e',
        'Zapin Langkah 12': 'f',
        'Joget Dangkung': 'a',
        'Tupeng Natuna': 'b',
        'Buluh Perindu': 'c',
        'Silat Bendera': 'd',
        'Dikir Kepri Bermadah': 'e',
        'Busana Melayu': 'g'
    },
    VC = ['c', 'f', 'd', 'b', 'e'];

function fg(x, y, s, o) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ') translate(-520 -900)" fill="#1d070b" opacity="' + (o || .85) + '">' +
        '<circle cx="520" cy="300" r="44"/>' +
        '<path d="M520 350c-70 12-110 110-130 230l-26 320h312l-26-320c-20-120-60-218-130-230z"/>' +
        '<path d="M470 270l50-76 50 76z"/>' +
        '</g>';
}

function art(v) {
    var c = PAL[v],
        m = MO[v],
        arc = '<path d="M390 520c-90-50-170-60-260-10" stroke="' + c[2] + '" stroke-width="6" fill="none" opacity=".8"/>',
        g;

    g = m == 1
        ? fg(390, 900, .78) + fg(640, 900, .92)
        : m == 2
            ? fg(240, 900, .6, .7) + fg(500, 900, .9) + fg(700, 900, .7, .75)
            : m == 3
                ? fg(520, 900, 1) + '<g fill="none" stroke="' + c[2] + '" stroke-width="5" opacity=".75"><path d="M390 520c-90-50-170-60-260-10"/><path d="M400 560c-110-20-190 20-280 90"/><path d="M630 520c80-60 150-70 200-40"/></g>'
                : m == 4
                    ? '<rect width="800" height="900" fill="url(#dm)"/>' + fg(520, 900, .95)
                    : fg(520, 900, 1) + arc;

    return '<svg viewBox="0 0 800 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="pg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset="1" stop-color="' + c[1] + '"/></linearGradient><radialGradient id="pr" cx=".7" cy=".3" r=".5"><stop offset="0" stop-color="' + c[2] + '" stop-opacity=".7"/><stop offset="1" stop-color="' + c[2] + '" stop-opacity="0"/></radialGradient><pattern id="dm" width="80" height="80" patternUnits="userSpaceOnUse"><path d="M40 4L76 40L40 76L4 40z" fill="none" stroke="' + c[2] + '" stroke-width="1.5" opacity=".4"/></pattern></defs><rect width="800" height="900" fill="url(#pg)"/><rect width="800" height="900" fill="url(#pr)"/>' + g + '</svg>';
}

function pad(n) {
    return n < 10 ? '0' + n : '' + n;
}

function show(el) {
    var k = el.querySelector('h4').textContent,
        d = DT[k];

    if (!d) return;

    grp = [].filter.call(el.parentNode.children, function(x) {
        return x.classList.contains('card');
    });

    gi = grp.indexOf(el);

    document.getElementById('mc').textContent = pad(gi + 1) + ' \u2014 ' + pad(grp.length);
    document.getElementById('mg').textContent = d[0];
    document.getElementById('mt').textContent = k;
    document.getElementById('mp').textContent = d[1];

    var f = document.getElementById('mf');

    f.innerHTML = '';

    d[2].forEach(function(r) {
        var a = document.createElement('dt'),
            b = document.createElement('dd');

        a.textContent = r[0];
        b.textContent = r[1];

        f.appendChild(a);
        f.appendChild(b);
    });

    var v = VR[k] || VC[gi % VC.length];

    md.dataset.v = v;
    md.classList.remove('rs');
    void md.offsetWidth;
    md.classList.add('rs');

    var ph = document.getElementById('mph'),
        tk = ++shown;

    ph.innerHTML = art(v);

    if (PHOTO[k]) {
        var im = new Image();

        im.alt = 'Foto tari ' + k;

        im.onload = function() {
            if (tk !== shown) return;

            ph.innerHTML = '';
            ph.appendChild(im);
        };

        im.src = PHOTO[k];
    }
}

function openD(el) {
    last = el;
    show(el);

    md.hidden = false;
    document.body.style.overflow = 'hidden';

    document.getElementById('mx').focus();
}

function closeD() {
    md.hidden = true;
    document.body.style.overflow = '';

    if (last) last.focus();
}

function go(n) {
    show(grp[(gi + n + grp.length) % grp.length]);
}

document.querySelectorAll('#jenis .card,#properti .card').forEach(function(c) {
    c.tabIndex = 0;
    c.setAttribute('role', 'button');

    var s = document.createElement('span');

    s.className = 'more';
    s.textContent = 'Lihat detail';

    c.appendChild(s);

    c.onclick = function() {
        openD(c);
    };

    c.onkeydown = function(e) {
        if (e.key == 'Enter' || e.key == ' ') {
            e.preventDefault();
            openD(c);
        }
    };
});

document.getElementById('mx').onclick = closeD;

document.getElementById('mpv').onclick = function() {
    go(-1);
};

document.getElementById('mnx').onclick = function() {
    go(1);
};

document.addEventListener('keydown', function(e) {
    if (md.hidden) return;

    if (e.key == 'Escape') closeD();
    if (e.key == 'ArrowLeft') go(-1);
    if (e.key == 'ArrowRight') go(1);
});

;

(function() {

    /* ---------- carousel generik ---------- */

    function car(tr, ctl, cb, hideN, side) {
        var k = [].slice.call(tr.children),
            cur = 0,
            mv = 0;

        ctl.className = side ? 'sa' : 'cc';

        ctl.innerHTML =
            '<button class="cb" type="button" aria-label="Sebelumnya">\u2039</button>' +
            (hideN ? '' : '<span class="cn"></span>') +
            (side ? '' : '<span class="cp"><i></i></span>') +
            '<button class="cb" type="button" aria-label="Berikutnya">\u203a</button>';

        var bt = ctl.querySelectorAll('.cb'),
            cn = ctl.querySelector('.cn'),
            bar = ctl.querySelector('i');

        function idx() {
            var x = tr.scrollLeft,
                b = 0,
                m = 1e9;

            if (x >= tr.scrollWidth - tr.clientWidth - 2) return k.length - 1;

            k.forEach(function(e, i) {
                var d = Math.abs(e.offsetLeft - x);

                if (d < m) {
                    m = d;
                    b = i;
                }
            });

            return b;
        }

        function go(i) {
            i = Math.max(0, Math.min(k.length - 1, i));

            tr.scrollTo({
                left: k[i].offsetLeft,
                behavior: 'smooth'
            });
        }

        function upd() {
            cur = idx();

            if (cn) cn.textContent = (cur + 1) + ' / ' + k.length;

            if (bar) {
                bar.style.width = ((tr.scrollLeft + tr.clientWidth) / tr.scrollWidth * 100) + '%';
            }

            bt[0].disabled = cur == 0;
            bt[1].disabled = cur == k.length - 1;

            if (cb) cb(cur);
        }

        /* tombol geser: pindah ke kartu sebelum/sesudah posisi scroll saat ini (aman di ujung kanan maupun kiri) */

        function step(dir) {
            var x = tr.scrollLeft,
                t = null,
                j;

            if (dir < 0) {
                for (j = k.length - 1; j >= 0; j--) {
                    if (k[j].offsetLeft < x - 4) {
                        t = k[j].offsetLeft;
                        break;
                    }
                }

                if (t === null) t = 0;

            } else {
                for (j = 0; j < k.length; j++) {
                    if (k[j].offsetLeft > x + 4) {
                        t = k[j].offsetLeft;
                        break;
                    }
                }

                if (t === null) return;
            }

            tr.scrollTo({
                left: t,
                behavior: 'smooth'
            });
        }

        bt[0].onclick = function() {
            step(-1);
        };

        bt[1].onclick = function() {
            step(1);
        };

        var t;

        tr.addEventListener('scroll', function() {
            cancelAnimationFrame(t);
            t = requestAnimationFrame(upd);
        });

        tr.addEventListener('keydown', function(e) {
            if (e.target !== tr) return;

            if (e.key == 'ArrowRight') {
                e.preventDefault();
                go(cur + 1);
            }

            if (e.key == 'ArrowLeft') {
                e.preventDefault();
                go(cur - 1);
            }
        });

        var d = 0,
            sx = 0,
            sl = 0;

        tr.addEventListener('pointerdown', function(e) {
            if (e.pointerType != 'mouse') return;

            d = 1;
            mv = 0;
            sx = e.clientX;
            sl = tr.scrollLeft;
        });

        window.addEventListener('pointermove', function(e) {
            if (!d) return;

            var dx = e.clientX - sx;

            if (Math.abs(dx) > 6) {
                mv = 1;
                tr.classList.add('drag');
            }

            if (mv) tr.scrollLeft = sl - dx;
        });

        window.addEventListener('pointerup', function() {
            if (!d) return;

            d = 0;

            if (mv) {
                tr.classList.remove('drag');
                go(idx());
            }
        });

        tr.addEventListener('click', function(e) {
            if (mv) {
                e.stopPropagation();
                e.preventDefault();
                mv = 0;
            }
        }, true);

        upd();

        return go;
    }


    /* ---------- SEJARAH: format halaman ----------

       Isi tiap objek: per (periode), j (judul pendek), lead (kalimat pembuka),
       dan opsional: isi (array 3 paragraf), tokoh (array), kut (kutipan jurnal), src (sumber).
       Teks berwarna emas miring dengan garis putus-putus = placeholder; ganti sesuai jurnal.
    */

    var SJ = [
        {
            per: 'Akar bersama sebelum 1824',
            j: 'Akar Melayu',
            lead: 'Tari Melayu di Kepulauan Riau tumbuh dari akar budaya yang sama dengan wilayah Melayu di sekitarnya.',

            isi: [
                'Beberapa abad lalu, sebelum Indonesia, Malaysia, dan Singapura terpisah, kawasan ini berada di bawah Kesultanan Johor-Riau-Lingga. Pembagian wilayah lewat Traktat Inggris-Belanda 1824 memisahkannya, tetapi kemiripan budaya dan kesenian tetap terjaga (Swastiwi & Hussin, 2007).',
                'Identitas tari Kepulauan Riau dikenali lewat gerak dasar Melayu. Marsan dan Siregar (2021) menyebut tujuh jenis gerak dasar, antara lain Langgam atau patah sembilan, Inang, Joget, Zapin, Silat, dan Jogi.',
                'Joget sebagai tari pergaulan berkembang di kalangan masyarakat pesisir, jauh dari kehidupan istana, dan kemudian dikenal sebagai Joget Dangkung (Swastiwi & Hussin, 2007).'
            ],

            tokoh: [
                'Kesultanan Johor-Riau-Lingga: wadah budaya Melayu sebelum 1824',
                'Traktat Inggris-Belanda 1824: memisahkan wilayah'
            ],

            kut: 'Poin kunci: kesamaan seni di tiga negara bertahan walau wilayahnya terpisah sejak 1824.',
            src: 'Sumber: Swastiwi & Hussin (2007); Marsan & Siregar (2021)'
        },

        {
            per: 'Sejak abad ke-13',
            j: 'Akulturasi zapin',
            lead: 'Zapin lahir dari pertemuan budaya Arab dan Melayu lewat jalur perdagangan dan dakwah Islam.',

            isi: [
                'Nurhayati dkk. (2025) menyebut zapin lahir dari akulturasi Arab dan Melayu sejak abad ke-13 Masehi di pesisir Nusantara. Kata zapin berasal dari bahasa Arab zafn, yaitu gerakan kaki cepat mengikuti irama tabuhan.',
                'Awalnya zapin hanya ditarikan laki-laki di lingkungan istana sebagai hiburan. Seiring waktu tarian ini menyebar ke masyarakat luas dan ditarikan juga oleh perempuan dengan tetap menjaga kesopanan.',
                'Selain hiburan, zapin menyampaikan nilai agama, adat, dan filosofi hidup, diiringi gambus dan marwas. Saat ini dikenal sekitar 92 jenis zapin rumpun Melayu.'
            ],

            tokoh: [
                'Zapin Penyengat: Pulau Penyengat',
                'Zapin Langkah 12: Tanjung Balau, Natuna'
            ],

            kut: 'Poin kunci: zapin menunjukkan cara masyarakat Melayu menerima pengaruh luar tanpa meninggalkan identitas lokalnya.',
            src: 'Sumber: Nurhayati dkk. (2025); Mustaqim & Supriadi (2025)'
        },

        {
            per: 'Sekitar 1919 hingga kini',
            j: 'Pulau Penyengat',
            lead: 'Zapin Penyengat berkembang di pusat warisan budaya Melayu dan diwariskan lebih dari seratus tahun.',

            isi: [
                'Menurut Hendra (2023), tari ini berkembang di Pulau Penyengat sekitar tahun 1919, dibawa oleh Encik Muhammad Riffin dan Raja Ahmad bin Daud, dan menjadi hiburan raja-raja Penyengat. Dahulu tari ini hanya ditarikan laki-laki.',
                'Setelah Encik Muhammad Riffin wafat, Raja Mahmud melanjutkan pengembangannya secara turun-temurun. Kini zapin Penyengat menyebar keluar pulau dan berpadu dengan budaya setempat, tetapi pola gerak dasar dan iringannya tetap.',
                'Zapin Penyengat bernapas Islam, memakai gambus dan marwas, serta tanpa properti. Ragam geraknya ada dua belas, antara lain duduk sembah, alif, titi batang, dan ayak-ayak (Ardelia & Syefriani, 2024). Tampubolon (2023) menafsirkan nilainya sebagai keseimbangan antara Tuhan, alam, dan manusia.'
            ],

            tokoh: [
                'Encik Muhammad Riffin dan Raja Ahmad bin Daud',
                'Raja Mahmud: melanjutkan pengembangan'
            ],

            kut: 'Poin kunci: Zapin Penyengat telah berjalan lebih dari seratus tahun sebagai identitas masyarakat pesisir Penyengat.',
            src: 'Sumber: Hendra (2023); Ardelia & Syefriani (2024); Tampubolon (2023)'
        },

        {
            per: '1913 sampai 1980-an',
            j: 'Joget nelayan',
            lead: 'Joget Dangkung dan Jogi berkembang di kampung nelayan dan menyebar ke banyak pulau, termasuk Dompak di Tanjungpinang.',

            isi: [
                'Joget Dangkung adalah tari pergaulan masyarakat nelayan Melayu. Namanya meniru bunyi gendang "dang" dan gong "kung", dengan tiga pemusik, satu penyanyi, dan empat hingga delapan penari (Swastiwi & Hussin, 2007).',
                'Mitra dkk. menulis bahwa kesenian ini bermula di Moro, Karimun, awalnya dipersembahkan bagi kerajaan Melayu, lalu berkembang di masyarakat pada 1913. Selama 1913 sampai 1963 ia menyebar ke Batam, Dompak, Moro, dan Pulau Mantang, lalu biola menggantikan alat musik awal.',
                'Dari rumpun joget lahir Jogi di Pulau Panjang, Batam. Sejak 1980-an Jogi dibawakan dari pulau ke pulau untuk mengisi pernikahan, mencapai puncak pada masa kepemimpinan Nyat Kadir, dan kini jarang dipentaskan (Saputri & Tarwiyani, 2023).'
            ],

            tokoh: [
                'Moro, Karimun: asal Joget Dangkung',
                'Nyat Kadir: masa kejayaan Jogi'
            ],

            kut: 'Poin kunci: lirik Joget Dangkung menggambarkan kehidupan nelayan, dan kehadirannya dinantikan di akhir musim melaut.',
            src: 'Sumber: Swastiwi & Hussin (2007); Mitra dkk. (t.t.); Saputri & Tarwiyani (2023)'
        },

        {
            per: 'Berbagai periode',
            j: 'Tradisi pulau',
            lead: 'Bintan, Anambas, dan Natuna menyimpan tradisi tari yang bertahan lewat cerita dan adat setempat.',

            isi: [
                'Malemang dari Desa Penaga, Bintan, menurut Tamara dan Syefriani (2025) sudah ada sejak abad ke-12 pada masa Kerajaan Melayu Kota Kara. Dahulu menjadi hiburan raja, kini menjadi hiburan masyarakat setempat.',
                'Gubang di Kepulauan Anambas adalah tarian bertopeng yang dipercaya sebagai tarian bunian. Menurut sejarah lisan Desa Candi, tarian ini dibawa suku laut dari Air Sene sekitar 1963 (Yuniar & Erawati, 2025; Widyanarto dkk., 2020).',
                'Tupeng Natuna dari Desa Kelanga memakai topeng wajah manusia dan beqok (monyet), piring, dan selendang yang menggambarkan keselarasan manusia, hewan, dan alam hutan Bedung (Saridin dkk., 2024). Tari Inai tumbuh bersama adat perkawinan Melayu dan di Lingga dilestarikan Sanggar Sri Kemuning (Wibowo dkk., 2020).'
            ],

            tokoh: [
                'Kerajaan Melayu Kota Kara: latar Malemang',
                'Air Sene: asal Gubang menurut tutur lisan'
            ],

            kut: 'Poin kunci: Gubang dan Tupeng mulai jarang tampil karena acara yang memerlukannya makin sedikit.',
            src: 'Sumber: Tamara & Syefriani (2025); Yuniar & Erawati (2025); Widyanarto dkk. (2020); Saridin dkk. (2024); Wibowo dkk. (2020)'
        },

        {
            per: 'Masa kini',
            j: 'Kreasi & pelestarian',
            lead: 'Seniman dan sanggar menata ulang tari tradisi agar mudah dibawakan generasi muda.',

            isi: [
                'Tari Inai ditata menjadi tari kreasi Seri Inai agar menarik dan dapat diperagakan masyarakat umum, terutama generasi muda (Wibowo & Widyanarto, 2020). Gubang direvitalisasi lewat pola lantai dan tata busana baru (Widyanarto dkk., 2020).',
                'Silat Bendera karya Widyanarto dikembangkan dari silat pengantin atau silat persembahan menjadi tari untuk enam penari (Widyanarto & Silalahi, 2023). Buluh Perindu mengangkat legenda Pulau Buluh di parade tari Kota Batam (Tamara & Widyanarto, 2023). Dikir Kepri Bermadah adalah pembaruan Dikir Barat oleh M. Mizan dari Pulau Lengkang (Feriyansyah & Prativi, 2023).',
                'Dalam survei Marsan dan Siregar (2021), 61% responden mengenal tari tradisi Kepulauan Riau. Penulis menyarankan dokumentasi lewat foto, video, dan buku, serta memperbanyak pertunjukan.'
            ],

            tokoh: [
                'Seri Inai: kreasi dari tari Inai Lingga',
                'Silat Bendera: karya Widyanarto'
            ],

            kut: 'Poin kunci: dokumentasi dan frekuensi pertunjukan menjadi cara menghidupkan identitas tari tradisi.',
            src: 'Sumber: Wibowo & Widyanarto (2020); Widyanarto dkk. (2020); Widyanarto & Silalahi (2023); Tamara & Widyanarto (2023); Feriyansyah & Prativi (2023); Marsan & Siregar (2021)'
        }
    ];

    var R = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

    function pg(d, i) {
        var A =
            '<div class="h-a"><div class="no">' + R[i] + '</div>' +
            (d.per ? '<div class="per">' + d.per + '</div>' : '') +
            '<h3>' + d.j + '</h3><p class="ld">' + d.lead + '</p>' +
            (d.ref ? '' : '<blockquote>' + d.kut + '</blockquote><ul class="tk">' +
                d.tokoh.map(function(t) {
                    return '<li>' + t + '</li>';
                }).join('') +
                '</ul>') +
            '</div>',

            B = d.ref
                ? '<div class="h-b"><ol class="tk">' +
                    REF.map(function(x) {
                        return '<li>' + x + '</li>';
                    }).join('') +
                    '</ol></div>'
                : '<div class="h-b">' +
                    d.isi.map(function(p) {
                        return '<p>' + p + '</p>';
                    }).join('') +
                    '<div class="src">' + d.src + '</div></div>';

        return '<article class="pg' + (d.ref ? ' ref' : '') +
            '" aria-label="Halaman ' + (i + 1) + ' dari ' + SJ.length + '">' +
            A + B + '</article>';
    }

    var hp = document.getElementById('hp'),
        hr = document.getElementById('hsr');

    hp.innerHTML = SJ.map(pg).join('');

    hr.innerHTML = SJ.map(function(d, i) {
        return '<button class="tab" role="tab" aria-selected="' +
            (i == 0) + '">' + R[i] + ' ' + d.j + '</button>';
    }).join('');

    var tabs = [].slice.call(hr.children),
        hgo = car(
            hp,
            document.getElementById('hc'),
            function(i) {
                tabs.forEach(function(t, k) {
                    t.setAttribute('aria-selected', k == i);
                });

                hr.scrollTo({
                    left: tabs[i].offsetLeft - 20,
                    behavior: 'smooth'
                });
            },
            true,
            true
        );

    tabs.forEach(function(t, i) {
        t.onclick = function() {
            hgo(i);
        };
    });

    /* Semua halaman sejarah dibuat sama tinggi (mengikuti halaman tertinggi) */

    function fit() {
        var kids = [].slice.call(hp.children);

        if (!kids.length) return;

        kids.forEach(function(k) {
            k.style.removeProperty('height');
        });

        var m = Math.max.apply(null, kids.map(function(k) {
            return k.offsetHeight;
        }));

        kids.forEach(function(k) {
            k.style.setProperty('height', m + 'px', 'important');
        });

        hp.style.height = (m + 24) + 'px';
    }

    hp.addEventListener('scroll', function() {
        requestAnimationFrame(fit);
    });

    window.addEventListener('resize', fit);
    window.addEventListener('load', fit);

    fit();

    /* ---------- JENIS TARI: kartu bergaya poster ---------- */

    var PAL = [
        ['#8B3445', '#4A1420'],
        ['#6D1F2D', '#2F2F2F'],
        ['#B08D57', '#6D1F2D'],
        ['#2F2F2F', '#8B3445']
    ];

    document.querySelectorAll('#jenis .card').forEach(function(c, i) {
        var k = c.querySelector('h4').textContent,
            d = DT[k];

        if (!d) return;

        var a = document.createElement('div');

        a.className = 'ja';
        a.style.background = 'linear-gradient(160deg,' + PAL[i % 4][0] + ',' + PAL[i % 4][1] + ')';

        a.innerHTML = '<span>' + k.charAt(0) + '</span><small>' + d[0] + '</small>';

        c.insertBefore(a, c.firstChild);

        if (PHOTO[k]) {
            var im = new Image();

            im.alt = 'Foto tari ' + k;

            im.onload = function() {
                a.classList.add('ok');
                a.appendChild(im);
            };

            im.src = PHOTO[k];
        }

        var l = document.createElement('ul');

        l.className = 'jf';

        d[2].slice(0, 3).forEach(function(r) {
            l.innerHTML += '<li><b>' + r[0] + '</b>' + r[1] + '</li>';
        });

        c.insertBefore(l, c.querySelector('.more'));
    });

    ['trad'].forEach(function(id) {
        var w = document.getElementById(id),
            t = w.querySelector('.car'),
            c = document.createElement('div');

        w.appendChild(c);

        var wasHidden = w.hidden;

        w.hidden = false;
        car(t, c, null, true, true);
        w.hidden = wasHidden;
    });


    /* ---------- PROPERTI: ikon ---------- */

    var IC = {
        'Tepak sirih': '<rect x="3" y="10" width="18" height="9" rx="1"/><path d="M5 10l1-4h12l1 4M12 6V4"/>',

        'Selendang & kipas': '<path d="M12 20L4 8a12 12 0 0 1 16 0z"/><path d="M12 20V6M12 20L7.5 7M12 20l4.5-13"/>',

        'Topeng': '<circle cx="9" cy="15" r="5"/><path d="M13 11l7-7M18 3l3 3"/>',

        'Busana Melayu': '<path d="M4 18c0-6 4-12 8-14 4 2 8 8 8 14zM4 18h16"/>',

        'Senjong atau cawan bertangkai lilin': '<path d="M3 20h18M6 20V10h12v10M12 3v4M7 5l2 3M17 5l-2 3"/>'
    };

    document.querySelectorAll('#properti .card').forEach(function(c) {
        var k = c.querySelector('h4').textContent,
            s = document.createElement('div');

        s.className = 'pi';

        s.innerHTML =
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            (IC[k] || '') +
            '</svg>';

        c.insertBefore(s, c.firstChild);

        if (PHOTO[k]) {
            var im = new Image();

            im.alt = 'Foto ' + k;
            im.className = 'pf';
            im.src = PHOTO[k];

            c.replaceChild(im, s);
        }
    });

})();

;

;

(function() {

    /* ==================================================================
       DATA — diverifikasi Des 2026.
       - Lokasi: hanya sanggar yang titiknya terdaftar di Google Maps (place ID + koordinat dicocokkan).
       - Kontak: hanya yang cocok dengan bio Instagram resmi atau nomor di Google Maps.
       - Kolom kosong = belum ditemukan sumber yang valid.
       - Cek ulang nomor & jam sebelum dipublikasikan; data bisa berubah.
    ================================================================== */

    const SANGGAR = [
        {
            id: "lembayung",
            nama: "Sanggar Lembayung",
            area: "Bukit Bestari",
            alamat: "Jl. Ir. Sutami No. 54 B, Tj. Pinang Timur",
            info: "Belajar tari · sejak 2004 · buka tiap hari",
            lat: 0.9130489,
            lng: 104.4634739,
            placeId: "ChIJ68S5Fm1z2TERTRRcTzGMUDw",
            instagram: "https://www.instagram.com/sanggarlembayungtanjungpinang/",
            whatsapp: "https://wa.me/6282288242125"
        },

        {
            id: "malay",
            nama: "Sanggar Seni Malay Nusantara Indonesia",
            area: "Bukit Bestari",
            alamat: "Jl. Basuki Rahmat No. 11 C, Tj. Ayun Sakti",
            info: "Jasa & pelatih tari, makeup, sewa kostum",
            lat: 0.907448,
            lng: 104.4632186,
            placeId: "ChIJnX-j519z2TER2ZO6-K9OXT0",
            instagram: "https://www.instagram.com/sanggar.malaynusantara/",
            whatsapp: "https://wa.me/6287815288524"
        },

        {
            id: "madyo",
            nama: "Sanggar Budaya Jawa Madyo Laras",
            area: "Bukit Bestari",
            alamat: "Jl. Pramuka Lr. Nias No. 16, Tj. Ayun Sakti",
            info: "Sanggar budaya Jawa · Senin–Sabtu",
            lat: 0.9010901,
            lng: 104.4609591,
            placeId: "ChIJqdA9-ohz2TERdUektsyIn8c"
        },

        {
            id: "pendawa",
            nama: "Sanggar Seni Putra Pendawa",
            area: "Tanjungpinang Timur",
            alamat: "Jl. Raya Tj. Uban, Pinang Kencana",
            info: "Sanggar seni",
            lat: 0.9368895,
            lng: 104.5102428,
            placeId: "ChIJedofQK5t2TERHklx6ZB4voM",
            telepon: "+62 812-7724-044"
        },

        {
            id: "kledang",
            nama: "Sanggar Kledang",
            area: "Tanjungpinang Barat",
            alamat: "WCFV+H4F, Tanjungpinang Barat",
            info: "Sanggar / studio seni",
            lat: 0.9239431,
            lng: 104.4428024,
            placeId: "ChIJKxEBbOpz2TERX6FHHund-Q4"
        }
    ];

    // Titik pusat tiap daerah (perkiraan) untuk menghitung jarak garis lurus.

    const LOKASI = [
        {
            nama: "Pulau Penyengat",
            ket: "Tanjungpinang Kota",
            lat: 0.9290,
            lng: 104.4176
        },

        {
            nama: "Tanjungpinang Kota",
            ket: "Kecamatan",
            lat: 0.9187,
            lng: 104.4554
        },

        {
            nama: "Tanjungpinang Barat",
            ket: "Kecamatan",
            lat: 0.9240,
            lng: 104.4430
        },

        {
            nama: "Tanjungpinang Timur",
            ket: "Kecamatan",
            lat: 0.9330,
            lng: 104.4900
        },

        {
            nama: "Bukit Bestari",
            ket: "Kecamatan",
            lat: 0.9080,
            lng: 104.4630
        }
    ];


    /* ---------- util ---------- */

    const esc = t => String(t).replace(/[&<>\"]/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;'
    }[c]));

    function km(a, b) {
        const R = 6371,
            rad = x => x * Math.PI / 180;

        const dLat = rad(b.lat - a.lat),
            dLng = rad(b.lng - a.lng);

        const h =
            Math.sin(dLat / 2) ** 2 +
            Math.cos(rad(a.lat)) *
            Math.cos(rad(b.lat)) *
            Math.sin(dLng / 2) ** 2;

        return 2 * R * Math.asin(Math.sqrt(h));
    }

    const fmtKm = d =>
        d < 0.95
            ? 'kurang dari 1 km'
            : '± ' + d.toFixed(1).replace('.', ',') + ' km';

    function mapLink(s) {
        const q = s.placeId
            ? s.nama + ' Tanjungpinang'
            : (s.cari || s.nama);

        return 'https://www.google.com/maps/search/?api=1&query=' +
            encodeURIComponent(q) +
            (s.placeId ? '&query_place_id=' + s.placeId : '');
    }

    const ICON = {
        ig: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',

        copy: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>',

        wa: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.5L3 21z"/></svg>',

        tel: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>'
    };

    function socials(s) {

        // Satu kontak per sanggar: Instagram > WhatsApp > Telepon.

        if (s.instagram) {
            return `<a class="soc" href="${s.instagram}" target="_blank" rel="noopener">${ICON.ig}Instagram</a>`;
        }

        if (s.whatsapp) {
            return `<a class="soc" href="${s.whatsapp}" target="_blank" rel="noopener">${ICON.wa}WhatsApp</a>`;
        }

        if (s.telepon) {
            return `<button type="button" class="soc copy" data-num="${esc(s.telepon)}" title="Salin ${esc(s.telepon)}" aria-label="Salin nomor telepon ${esc(s.telepon)}">${ICON.tel}<span>Telepon</span></button>`;
        }

        return '<span class="nosoc">Kontak belum tersedia</span>';
    }

    function card(s, distText) {
        const exact = !!s.placeId;

        return `<div class="card"><div class="card-main"><b>${esc(s.nama)}</b>` +
            `<span class="sub">${esc(s.alamat)}</span><span class="sub">${esc(s.info)}</span>` +
            (distText ? `<span class="dist">${distText}</span>` : '') +
            `<div class="socs">${socials(s)}</div></div>` +
            `<a class="map" href="${mapLink(s)}" target="_blank" rel="noopener">${exact ? 'Lihat peta →' : 'Lihat area →'}</a></div>`;
    }


    /* ---------- statistik ---------- */

    document.getElementById('statSanggar').textContent = SANGGAR.length;
    document.getElementById('statDaerah').textContent = LOKASI.length;


    /* ---------- dropdown ---------- */

    const dd = document.getElementById('dd'),
        btn = document.getElementById('ddBtn'),
        label = document.getElementById('ddLabel'),
        list = document.getElementById('ddList'),
        results = document.getElementById('results');

    let selected = -1,
        active = -1;

    list.innerHTML = LOKASI.map((l, i) =>
        `<li class="dd-opt" role="option" id="opt${i}" data-i="${i}" aria-selected="false">${l.nama}<small>${l.ket}</small></li>`
    ).join('');

    const opts = [...list.children];

    function setActive(i) {
        active = i;

        opts.forEach((o, k) => o.classList.toggle('active', k === i));

        if (i >= 0) {
            btn.setAttribute('aria-activedescendant', 'opt' + i);
            opts[i].scrollIntoView({
                block: 'nearest'
            });
        }
    }

    function openList() {
        list.hidden = false;
        dd.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');

        setActive(selected >= 0 ? selected : 0);
    }

    function closeList() {
        list.hidden = true;
        dd.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.removeAttribute('aria-activedescendant');

        setActive(-1);
    }

    function choose(i) {
        selected = i;

        opts.forEach((o, k) => o.setAttribute('aria-selected', k === i));

        label.textContent = LOKASI[i].nama;
        btn.classList.add('has-value');

        closeList();
        showResults(i);
    }

    function showResults(i) {
        const l = LOKASI[i];

        const located = SANGGAR.filter(s => s.lat != null)
            .map(s => ({
                s,
                d: km(l, s)
            }))
            .sort((a, b) => a.d - b.d);

        const unknown = SANGGAR.filter(s => s.lat == null);

        const distText = ({s, d}) =>
            s.approx
                ? (s.area === l.nama ? 'Di daerah ini' : fmtKm(d) + ' (perkiraan)')
                : fmtKm(d);

        results.innerHTML =
            `<div class="res-head">Sanggar tari terdekat dari <strong>${esc(l.nama)}</strong></div>` +
            located.map(x => card(x.s, distText(x))).join('') +
            (unknown.length
                ? `<div class="sep">Lokasi pasti belum diketahui</div>` +
                    unknown.map(s => card(s, '')).join('')
                : '') +
            `<div class="note">Jarak adalah garis lurus dari pusat daerah, bukan jarak tempuh.</div>`;

        results.hidden = false;
    }

    results.addEventListener('click', e => {
        const b = e.target.closest('.copy');

        if (!b) return;

        const num = b.dataset.num;

        const fallback = () => {
            const t = document.createElement('textarea');

            t.value = num;
            t.style.position = 'fixed';
            t.style.opacity = '0';

            document.body.appendChild(t);
            t.select();

            try {
                document.execCommand('copy');
            } catch(_) {}

            t.remove();
        };

        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(num).catch(fallback);
        } else {
            fallback();
        }
    });

    btn.addEventListener('click', () => list.hidden ? openList() : closeList());

    list.addEventListener('click', e => {
        const o = e.target.closest('.dd-opt');

        if (o) choose(+o.dataset.i);
    });

    list.addEventListener('mousemove', e => {
        const o = e.target.closest('.dd-opt');

        if (o) setActive(+o.dataset.i);
    });

    btn.addEventListener('keydown', e => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();

            if (list.hidden) return openList();

            setActive(
                (active + (e.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length
            );

        } else if (e.key === 'Enter' || e.key === ' ') {
            if (!list.hidden && active >= 0) {
                e.preventDefault();
                choose(active);
            }

        } else if (e.key === 'Escape') {
            closeList();
        }
    });

    document.addEventListener('click', e => {
        if (!dd.contains(e.target)) closeList();
    });

})();