
/* =========================================
   AMANI BLOOM - LUXURY FLORAL BOUTIQUE
   JavaScript - Complete Version
========================================= */

/* FLOWERS */

const flowers = [
  {id:'pink',name:{fr:'Bouquet rose et mauve',en:'Pink and mauve bouquet',ar:'باقة وردي وموف'},desc:{fr:'Roses roses et mauves',en:'Pink and mauve roses',ar:'ورود وردية وموف'},price:350,img:'assets/amani-flowers.png'},
  {id:'white',name:{fr:'Roses blanches',en:'White roses',ar:'ورود بيضاء'},desc:{fr:'Élégantes et délicates',en:'Elegant and delicate',ar:'أنيقة ورقيقة'},price:350,img:'assets/roseblanche.jpg'},
  {id:'red',name:{fr:'Roses rouges',en:'Red roses',ar:'ورود حمراء'},desc:{fr:'Classiques et romantiques',en:'Classic and romantic',ar:'كلاسيكية ورومانسية'},price:400,img:'assets/roserouge.jpg'},
  {id:'bouquet1',name:{fr:'Bouquet violet',en:'Purple bouquet',ar:'باقة بنفسجية'},desc:{fr:'Un bouquet raffiné',en:'A refined bouquet',ar:'باقة راقية'},price:500,img:'assets/bouquet.webp'},
  {id:'bouquet2',name:{fr:'Bouquet champêtre',en:'Wildflower bouquet',ar:'باقة زهور طبيعية'},desc:{fr:'Naturel et élégant',en:'Natural and elegant',ar:'طبيعية وأنيقة'},price:520,img:'assets/bouquet2.webp'},
  {id:'bouquet3',name:{fr:'Bouquet bleu et rose',en:'Blue and pink bouquet',ar:'باقة أزرق ووردي'},desc:{fr:'Des couleurs douces',en:'Soft colours',ar:'ألوان ناعمة'},price:520,img:'assets/bouquet3.webp'},
  {id:'blue',name:{fr:'Bouquet bleu',en:'Blue bouquet',ar:'باقة زرقاء'},desc:{fr:'Des tons bleus et mauves',en:'Blue and mauve tones',ar:'درجات الأزرق والموف'},price:450,img:'assets/rose-bleus.jpg'},
  {id:'field',name:{fr:'Fleurs champêtres',en:'Wildflowers',ar:'زهور طبيعية متنوعة'},desc:{fr:'Un mélange de fleurs colorées',en:'A mix of colourful flowers',ar:'مزيج من الزهور الملونة'},price:400,img:'assets/rose-fleurs.jpg'},
  {id:'orange',name:{fr:'Roses orangées',en:'Orange roses',ar:'ورود برتقالية'},desc:{fr:'Des couleurs lumineuses',en:'Bright colours',ar:'ألوان مشرقة'},price:400,img:'assets/rose-orange.jpg'},
  {id:'single-pink',name:{fr:'Rose rose',en:'Pink rose',ar:'وردة وردية'},desc:{fr:'Une rose délicate',en:'A delicate rose',ar:'وردة رقيقة'},price:250,img:'assets/rose-rose.jpg'}
];

/* TRANSLATIONS */

const T = {
fr:{
navHome:'⌂ Accueil',navFlowers:'❀ Nos fleurs',navBouquet:'💐 Home Bouquet',navAbout:'♡ À propos',navContact:'✉ Contact',
choose:'Choose your flowers ♡',myCart:'🛍 Mon panier',tagline:'Des fleurs pour chaque émotion ♡',
welcome:'WELCOME TO AMANI BLOOM',heroTitle:'Flowers make<br>everything better ♡',
heroText:'Découvrez notre collection de fleurs et créez votre propre bouquet selon vos envies.',
discover:'Découvrir nos fleurs',collection:'OUR COLLECTION',ourFlowers:'Nos fleurs',chooseFlowers:'Choisissez vos fleurs préférées ♡',
createBouquet:'CREATE YOUR OWN BOUQUET',homeBouquet:'Home Bouquet 💐',bouquetDescription:'Composez votre bouquet en choisissant les fleurs et les quantités.',
goodNews:'Bonne nouvelle !',discount:'10% de réduction',discountCondition:'à partir de 10 fleurs dans votre bouquet.',
composition:'Votre composition ♡',flowerCount:'Nombre de fleurs',subtotal:'Sous-total',reduction:'Réduction',total:'Total',
addBouquet:'Ajouter mon bouquet au panier',aboutUs:'ABOUT US',aboutTitle:'À propos de Amani Bloom ♡',
aboutText1:'Bienvenue chez Amani Bloom, un espace dédié à la beauté des fleurs et aux petites attentions.',
aboutText2:"Je suis Zineb Amani Bouchekout, étudiante en Master 2 Réseaux et Télécommunications. Passionnée par les fleurs et les couleurs douces, j'ai créé ce petit projet pour partager ma passion.",
letsTalk:"LET'S TALK",contactTitle:'Contactez-nous',contactText:'Nous serons ravis de vous répondre ♡',email:'✉ Email :',phone:'☎ Téléphone :',
footerText:'Flowers are always a good idea.',createdBy:'Créé par Zineb Amani Bouchekout ♡',
myCartTitle:'Mon panier 🛍',checkout:'Continuer vers la facture',deliveryInfo:'Informations de livraison ♡',
fullName:'Nom complet',customerPhone:'Numéro de téléphone',deliveryDate:'Date de livraison',chooseCard:'Choisissez votre carte ♡',
classicCard:'Carte classique',romanticCard:'Carte romantique',birthdayCard:'Carte anniversaire',elegantCard:'Carte élégante',customCard:'Carte personnalisée',
personalMessage:'Votre message personnalisé ♡',messagePlaceholder:'Écrivez votre petit message ici...',generateInvoice:'Générer ma facture',printInvoice:'Imprimer la facture',
add:'Ajouter +',perStem:'/ tige',oneFlower:'1 fleur',emptyCart:'Votre panier est vide ♡',remove:'Supprimer',
discountHint:'Ajoutez 10 fleurs pour profiter de la réduction.',discountSuccess:'Félicitations ! Vous bénéficiez de 10% de réduction ♡',
discountRemaining:'Ajoutez encore {n} fleur(s) pour obtenir 10% de réduction.',
summary:'Résumé de votre commande',noMessage:'Aucun message ajouté',client:'Client',invoice:'FACTURE / BON DE COMMANDE',
delivery:'Date de livraison',cardType:'Type de carte',attachedMessage:'Message à joindre',thanks:'Merci pour votre confiance ♡',
invalidCart:'Votre panier est vide.',bouquetName:'Home Bouquet personnalisé',quantity:'Quantité'
},

en:{
navHome:'⌂ Home',navFlowers:'❀ Our flowers',navBouquet:'💐 Home Bouquet',navAbout:'♡ About',navContact:'✉ Contact',
choose:'Choose your flowers ♡',myCart:'🛍 My cart',tagline:'Flowers for every emotion ♡',
welcome:'WELCOME TO AMANI BLOOM',heroTitle:'Flowers make<br>everything better ♡',
heroText:'Discover our flower collection and create your own bouquet just the way you like it.',
discover:'Discover our flowers',collection:'OUR COLLECTION',ourFlowers:'Our flowers',chooseFlowers:'Choose your favourite flowers ♡',
createBouquet:'CREATE YOUR OWN BOUQUET',homeBouquet:'Home Bouquet 💐',bouquetDescription:'Create your bouquet by choosing flowers and quantities.',
goodNews:'Good news!',discount:'10% discount',discountCondition:'when you add at least 10 flowers to your bouquet.',
composition:'Your bouquet ♡',flowerCount:'Number of flowers',subtotal:'Subtotal',reduction:'Discount',total:'Total',
addBouquet:'Add my bouquet to cart',aboutUs:'ABOUT US',aboutTitle:'About Amani Bloom ♡',
aboutText1:'Welcome to Amani Bloom, a place dedicated to the beauty of flowers and thoughtful little gestures.',
aboutText2:'I am Zineb Amani Bouchekout, a Master 2 student in Networks and Telecommunications. Passionate about flowers and soft colours, I created this little project to share my passion.',
letsTalk:"LET'S TALK",contactTitle:'Contact us',contactText:'We would be happy to hear from you ♡',email:'✉ Email:',phone:'☎ Phone:',
footerText:'Flowers are always a good idea.',createdBy:'Created by Zineb Amani Bouchekout ♡',
myCartTitle:'My cart 🛍',checkout:'Continue to invoice',deliveryInfo:'Delivery information ♡',
fullName:'Full name',customerPhone:'Phone number',deliveryDate:'Delivery date',chooseCard:'Choose your card ♡',
classicCard:'Classic card',romanticCard:'Romantic card',birthdayCard:'Birthday card',elegantCard:'Elegant card',customCard:'Custom card',
personalMessage:'Your personal message ♡',messagePlaceholder:'Write your little message here...',generateInvoice:'Generate my invoice',printInvoice:'Print invoice',
add:'Add +',perStem:'/ stem',oneFlower:'1 flower',emptyCart:'Your cart is empty ♡',remove:'Remove',
discountHint:'Add 10 flowers to enjoy the discount.',discountSuccess:'Congratulations! You get a 10% discount ♡',
discountRemaining:'Add {n} more flower(s) to get a 10% discount.',
summary:'Your order summary',noMessage:'No message added',client:'Customer',invoice:'INVOICE / ORDER FORM',
delivery:'Delivery date',cardType:'Card type',attachedMessage:'Message to include',thanks:'Thank you for your trust ♡',
invalidCart:'Your cart is empty.',bouquetName:'Custom Home Bouquet',quantity:'Quantity'
},

ar:{
navHome:'⌂ الرئيسية',navFlowers:'❀ الورود',navBouquet:'💐 اصنع باقتك',navAbout:'♡ من نحن',navContact:'✉ اتصل بنا',
choose:'اختاري ورودك المفضلة ♡',myCart:'🛍 سلتي',tagline:'ورود لكل إحساس ومناسبة ♡',
welcome:'مرحباً بكم في AMANI BLOOM',heroTitle:'الورود تجعل<br>كل شيء أجمل ♡',
heroText:'اكتشفي مجموعتنا من الورود وصممي باقتك الخاصة كما تحبين.',
discover:'اكتشفي ورودنا',collection:'مجموعتنا',ourFlowers:'ورودنا',chooseFlowers:'اختاري ورودك المفضلة ♡',
createBouquet:'صممي باقتك الخاصة',homeBouquet:'اصنعي باقتك 💐',bouquetDescription:'اختاري أنواع الورود والكميات لتصميم باقتك الخاصة.',
goodNews:'خبر سار !',discount:'تخفيض 10%',discountCondition:'عند إضافة 10 ورود أو أكثر إلى باقتك.',
composition:'تشكيلتك الخاصة ♡',flowerCount:'عدد الورود',subtotal:'المجموع الفرعي',reduction:'التخفيض',total:'المجموع',
addBouquet:'أضيفي باقتي إلى السلة',aboutUs:'من نحن',aboutTitle:'عن Amani Bloom ♡',
aboutText1:'مرحباً بك في Amani Bloom، فضاء مخصص لجمال الورود والهدايا واللفتات الجميلة.',
aboutText2:'أنا زينب أماني بوشكوت، طالبة ماستر 2 شبكات واتصالات. أحب الورود والألوان الهادئة، وأنشأت هذا المشروع الصغير لمشاركة شغفي معكم.',
letsTalk:'تواصلي معنا',contactTitle:'اتصلوا بنا',contactText:'يسعدنا الرد على رسائلكم ♡',email:'✉ البريد الإلكتروني:',phone:'☎ الهاتف:',
footerText:'الورود دائماً فكرة جميلة.',createdBy:'من تصميم زينب أماني بوشكوت ♡',
myCartTitle:'سلتي 🛍',checkout:'المتابعة إلى الفاتورة',deliveryInfo:'معلومات التوصيل ♡',
fullName:'الاسم الكامل',customerPhone:'رقم الهاتف',deliveryDate:'تاريخ التوصيل',chooseCard:'اختاري البطاقة ♡',
classicCard:'بطاقة كلاسيكية',romanticCard:'بطاقة رومانسية',birthdayCard:'بطاقة عيد الميلاد',elegantCard:'بطاقة أنيقة',customCard:'بطاقة مخصصة',
personalMessage:'رسالتك الخاصة ♡',messagePlaceholder:'اكتبي رسالتك الصغيرة هنا...',generateInvoice:'إنشاء الفاتورة',printInvoice:'طباعة الفاتورة',
add:'إضافة +',perStem:'/ للوردة',oneFlower:'وردة واحدة',emptyCart:'سلتك فارغة ♡',remove:'حذف',
discountHint:'أضيفي 10 ورود للاستفادة من التخفيض.',discountSuccess:'تهانينا! تحصلين على تخفيض 10% ♡',
discountRemaining:'أضيفي {n} وردة أخرى للحصول على تخفيض 10%.',
summary:'ملخص طلبك',noMessage:'لم تتم إضافة رسالة',client:'الزبون',invoice:'فاتورة / وصل الطلب',
delivery:'تاريخ التوصيل',cardType:'نوع البطاقة',attachedMessage:'الرسالة المرفقة',thanks:'شكراً على ثقتكم ♡',
invalidCart:'سلتك فارغة.',bouquetName:'باقة مخصصة',quantity:'الكمية'
}
};

/* GLOBAL VARIABLES */

let currentLang = 'fr';
let cart = [];

let bouquetCounts = Object.fromEntries(
    flowers.map(f => [f.id, 0])
);

/* HELPER FUNCTIONS */

const money = amount =>
    Math.round(amount).toLocaleString(
        currentLang === 'fr' ? 'fr-FR' : 'en-US'
    ) + ' DA';

function tr(key) {
    return T[currentLang][key] || T.fr[key] || key;
}

function flowerName(f) {
    return f.name[currentLang] || f.name.fr;
}

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        '&':'&amp;',
        '<':'&lt;',
        '>':'&gt;',
        '"':'&quot;',
        "'":'&#39;'
    }[char]));
}

/* TRANSLATIONS */

function applyTranslations() {

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;

        if (T[currentLang][key] !== undefined) {
            el.innerHTML = T[currentLang][key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.placeholder = tr(el.dataset.i18nPlaceholder);
    });

    document.documentElement.lang = currentLang;

    document.documentElement.dir =
        currentLang === 'ar' ? 'rtl' : 'ltr';

    document.title =
        currentLang === 'ar'
        ? 'Amani Bloom | متجر الورود'
        : 'Amani Bloom | Flower Shop';

    renderFlowers();
    renderBuilder();
    updateCart();
    updatePreview();
}

/* FLOWER COLLECTION */

function renderFlowers() {

    const grid = document.getElementById('flowerGrid');

    if (!grid) return;

    grid.innerHTML = flowers.map(f => `
        <article class="flower-card">

            <img
                src="${f.img}"
                alt="${escapeHtml(flowerName(f))}"
                onerror="this.style.display='none'; console.error('Image introuvable:',this.src);"
            >

            <div class="flower-info">

                <h3>${escapeHtml(flowerName(f))}</h3>

                <p>${escapeHtml(f.desc[currentLang])}</p>

                <div class="flower-bottom">

                    <strong>
                        ${money(f.price)} ${tr('perStem')}
                    </strong>

                    <button
                        class="small-btn"
                        onclick="addFlower('${f.id}')"
                    >
                        ${tr('add')}
                    </button>

                </div>

            </div>

        </article>
    `).join('');
}

/* BOUQUET BUILDER */

function renderBuilder() {
    const builder = document.getElementById('builderList');

    if (!builder) return;

    builder.innerHTML = flowers.map(f => `
        <div class="builder-row">

            <img
                src="${f.img}"
                alt="${escapeHtml(flowerName(f))}"
                onerror="this.style.visibility='hidden'"
            >

            <div class="flower-name">
                <strong>${escapeHtml(flowerName(f))}</strong>
                <small>${money(f.price)} ${tr('perStem')}</small>
            </div>

            <div class="quantity">
                <button
                    type="button"
                    onclick="changeQty('${f.id}', -1)"
                    aria-label="Decrease quantity"
                >−</button>

                <b id="qty-${f.id}">${bouquetCounts[f.id]}</b>

                <button
                    type="button"
                    onclick="changeQty('${f.id}', 1)"
                    aria-label="Increase quantity"
                >+</button>
            </div>

        </div>
    `).join('');

    updateBouquet();
}


/* CHANGE FLOWER QUANTITY */

function changeQty(id, amount) {

    if (!Object.prototype.hasOwnProperty.call(bouquetCounts, id)) {
        return;
    }

    bouquetCounts[id] = Math.max(
        0,
        bouquetCounts[id] + amount
    );

    const qtyElement = document.getElementById(`qty-${id}`);

    if (qtyElement) {
        qtyElement.textContent = bouquetCounts[id];
    }

    updateBouquet();
}

/* BOUQUET CALCULATIONS */

function getBouquetTotals() {

    let count = 0;
    let subtotal = 0;

    flowers.forEach(f => {

        count += bouquetCounts[f.id];

        subtotal += bouquetCounts[f.id] * f.price;

    });

    const discount = count >= 10
        ? subtotal * 0.10
        : 0;

    return {
        count,
        subtotal,
        discount,
        total: subtotal - discount
    };
}

function updateBouquet() {

    const t = getBouquetTotals();

    const qty = document.getElementById('bouquetQty');
    const subtotal = document.getElementById('bouquetSubtotal');
    const discount = document.getElementById('bouquetDiscount');
    const total = document.getElementById('bouquetTotal');
    const message = document.getElementById('discountMessage');
    const button = document.getElementById('addBouquet');

    if (qty) qty.textContent = t.count;

    if (subtotal) subtotal.textContent = money(t.subtotal);

    if (discount) discount.textContent = '-' + money(t.discount);

    if (total) total.textContent = money(t.total);

    if (message) {
        message.textContent = t.count >= 10
            ? tr('discountSuccess')
            : tr('discountRemaining').replace('{n}', 10 - t.count);
    }

    if (button) {
        button.disabled = t.count === 0;
    }
}

/* ADD FLOWER TO CART */

function addFlower(id) {

    const f = flowers.find(x => x.id === id);

    if (!f) return;

    cart.push({
        id: f.id,
        name: flowerName(f),
        details: tr('oneFlower'),
        qty: 1,
        total: f.price
    });

    updateCart();
    openModal('cartModal');
}

/* ADD CUSTOM BOUQUET */

function addBouquet() {

    const t = getBouquetTotals();

    if (!t.count) return;

    const details = flowers
        .filter(f => bouquetCounts[f.id] > 0)
        .map(f =>
            `${flowerName(f)} × ${bouquetCounts[f.id]}`
        )
        .join(', ');

    cart.push({
        name: tr('bouquetName'),
        details,
        qty: t.count,
        total: t.total,
        discount: t.discount
    });

    bouquetCounts = Object.fromEntries(
        flowers.map(f => [f.id, 0])
    );

    renderBuilder();
    updateCart();

    openModal('cartModal');
}

/* CART */

function cartTotal() {

    return cart.reduce(
        (sum, item) => sum + item.total,
        0
    );
}

function updateCart() {

    const count = cart.reduce(
        (sum, item) => sum + item.qty,
        0
    );

    const countElement = document.getElementById('cartCount');
    const countTop = document.getElementById('cartCountTop');

    if (countElement) countElement.textContent = count;

    if (countTop) countTop.textContent = count;

    const container = document.getElementById('cartItems');

    if (container) {

        if (!cart.length) {

            container.innerHTML = `<p>${tr('emptyCart')}</p>`;

        } else {

            container.innerHTML = cart.map((item, index) => `

                <div class="cart-line">

                    <div>

                        <strong>${escapeHtml(item.name)}</strong>

                        <br>

                        <small>${escapeHtml(item.details || '')}</small>

                    </div>

                    <div>

                        <strong>${money(item.total)}</strong>

                        <button onclick="removeCart(${index})">
                            ${tr('remove')}
                        </button>

                    </div>

                </div>

            `).join('');
        }
    }

    const totalElement = document.getElementById('cartTotal');

    if (totalElement) {
        totalElement.textContent = money(cartTotal());
    }

    updatePreview();
}

function removeCart(index) {

    if (index < 0 || index >= cart.length) return;

    cart.splice(index, 1);

    updateCart();
}

/* MODALS */

function openModal(id) {

    const modal = document.getElementById(id);

    if (!modal) return;

    modal.classList.add('show');

    modal.setAttribute('aria-hidden', 'false');
}

function closeModal(id) {

    const modal = document.getElementById(id);

    if (!modal) return;

    modal.classList.remove('show');

    modal.setAttribute('aria-hidden', 'true');
}

/* MODAL EVENTS */

document.querySelectorAll('[data-close]').forEach(button => {

    button.addEventListener('click', () => {
        closeModal(button.dataset.close);
    });

});

document.querySelectorAll('.modal').forEach(modal => {

    modal.addEventListener('click', event => {

        if (event.target === modal) {
            closeModal(modal.id);
        }

    });

});

/* CART BUTTONS */

const openCartButton = document.getElementById('openCart');

if (openCartButton) {
    openCartButton.addEventListener('click', () => {
        updateCart();
        openModal('cartModal');
    });
}

const openCartTopButton = document.getElementById('openCartTop');

if (openCartTopButton) {
    openCartTopButton.addEventListener('click', () => {
        updateCart();
        openModal('cartModal');
    });
}

const addBouquetButton = document.getElementById('addBouquet');

if (addBouquetButton) {
    addBouquetButton.addEventListener('click', addBouquet);
}

/* INVOICE PREVIEW */

function updatePreview() {

    const preview = document.getElementById('invoicePreview');

    if (!preview) return;

    preview.innerHTML = `

        <strong>${tr('summary')}</strong>

        <br><br>

        ${
            cart.map(item =>
                `${escapeHtml(item.name)} : ${money(item.total)}`
            ).join('<br>')
        }

        <hr>

        <strong>
            ${tr('total')} : ${money(cartTotal())}
        </strong>

    `;
}

/* CHECKOUT */

const checkoutButton = document.getElementById('checkoutBtn');

if (checkoutButton) {

    checkoutButton.addEventListener('click', () => {

        if (!cart.length) {
            alert(tr('invalidCart'));
            return;
        }

        const today = new Date();

        const localToday = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split('T')[0];

        const dateInput = document.getElementById('deliveryDate');

        if (dateInput) {
            dateInput.min = localToday;
        }

        updatePreview();

        closeModal('cartModal');

        openModal('invoiceModal');

    });

}

/* CUSTOMER MESSAGE */

const customerMessage = document.getElementById('customerMessage');

if (customerMessage) {
    customerMessage.addEventListener('input', updatePreview);
}

/* GENERATE INVOICE */

const orderForm = document.getElementById('orderForm');

if (orderForm) {

    orderForm.addEventListener('submit', event => {

        event.preventDefault();

        if (!cart.length) {

            alert(tr('invalidCart'));

            closeModal('invoiceModal');

            return;
        }

        const name = document.getElementById('customerName').value.trim();

        const phone = document.getElementById('customerPhone').value.trim();

        const date = document.getElementById('deliveryDate').value;

        const message = document.getElementById('customerMessage').value.trim();

        const card = document.getElementById('cardType').value;

        const cardKeys = {
            classic: 'classicCard',
            romantic: 'romanticCard',
            birthday: 'birthdayCard',
            elegant: 'elegantCard',
            custom: 'customCard'
        };

        const lines = cart.map(item => `

            <div class="invoice-line">

                <span>

                    <strong>${escapeHtml(item.name)}</strong>

                    <br>

                    <small>${escapeHtml(item.details || '')}</small>

                </span>

                <strong>${money(item.total)}</strong>

            </div>

        `).join('');

        document.getElementById('finalInvoice').innerHTML = `

            <div class="invoice-title">
                Amani Bloom ♡
            </div>

            <p style="text-align:center">
                ${tr('invoice')}
            </p>

            <hr style="margin:20px 0">

            <p>

                <strong>${tr('client')} :</strong>
                ${escapeHtml(name)}

                <br>

                <strong>${tr('customerPhone')} :</strong>
                ${escapeHtml(phone)}

                <br>

                <strong>${tr('delivery')} :</strong>
                ${escapeHtml(date)}

            </p>

            <hr style="margin:20px 0">

            ${lines}

            <div class="invoice-line">

                <strong>${tr('total')}</strong>

                <strong>${money(cartTotal())}</strong>

            </div>

            <div class="invoice-message">

                <strong>${tr('cardType')} :</strong>

                <p>${tr(cardKeys[card] || 'customCard')}</p>

                <br>

                <strong>${tr('attachedMessage')} :</strong>

                <p>
                    ${message ? escapeHtml(message) : tr('noMessage')}
                </p>

            </div>

            <p style="text-align:center;margin-top:30px;line-height:1.8">

                ${tr('thanks')}

                <br>

                Amani Bloom

                <br>

                Zineb Amani Bouchekout

            </p>

        `;

        closeModal('invoiceModal');

        openModal('finalInvoiceModal');

    });

}

/* PRINT INVOICE */

const printButton = document.getElementById('printInvoice');

if (printButton) {

    printButton.addEventListener('click', () => {
        window.print();
    });

}

/* LANGUAGE SWITCHER */

const languageSelector = document.getElementById('language');

if (languageSelector) {

    languageSelector.addEventListener('change', event => {

        const selectedLanguage = event.target.value;

        if (!T[selectedLanguage]) return;

        currentLang = selectedLanguage;

        applyTranslations();

    });

}

/* =========================================
   LUXURY PETALS ANIMATION
========================================= */

function createPetals() {

    // Avoid creating the container twice
    if (document.getElementById('petals-container')) return;

    const container = document.createElement('div');

    container.id = 'petals-container';

    document.body.appendChild(container);

    // Respect reduced motion settings
    if (window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    const isMobile = window.innerWidth <= 700;

    const petalsCount = isMobile ? 8 : 18;

    for (let i = 0; i < petalsCount; i++) {

        const petal = document.createElement('span');

        petal.className = 'petal';

        const size = 8 + Math.random() * 8;

        petal.style.left = Math.random() * 100 + '%';

        petal.style.width = size + 'px';

        petal.style.height = (size * 1.4) + 'px';

        petal.style.animationDuration =
            (8 + Math.random() * 8) + 's';

        petal.style.animationDelay =
            (-Math.random() * 15) + 's';

        container.appendChild(petal);

    }

}

/* START WEBSITE */

applyTranslations();

createPetals();
