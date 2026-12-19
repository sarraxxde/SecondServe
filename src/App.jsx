import { useEffect, useRef, useState } from "react";

/* ───────── Données de démonstration (remplacez par votre API) ───────── */
const KIND = { restaurant: "Restaurant", patisserie: "Pâtisserie", grande_surface: "Grande surface" };
const STORES0 = [
  { id: 1, name: "Pâtisserie Mehrez", kind: "patisserie", city: "La Marsa", area: "La Marsa — Centre", coordinates: [36.8791, 10.3247], verified: true, active: true },
  { id: 2, name: "Restaurant Dar Zarrouk", kind: "restaurant", city: "Sidi Bou Saïd", area: "Sidi Bou Saïd — Centre", coordinates: [36.8704, 10.3412], verified: true, active: true },
  { id: 3, name: "Monoprix Lac 2", kind: "grande_surface", city: "Les Berges du Lac", area: "Les Berges du Lac — Lac 2", coordinates: [36.8461, 10.2725], verified: true, active: true },
  { id: 4, name: "Carrefour La Marsa", kind: "grande_surface", city: "La Marsa", area: "La Marsa — Zone commerciale", coordinates: [36.8844, 10.3291], verified: false, active: true },
  { id: 5, name: "Boulangerie El Khobz", kind: "patisserie", city: "Tunis Centre", area: "Tunis Centre — Centre-ville", coordinates: [36.8008, 10.1817], verified: false, active: false },
];
const OFFERS0 = [
  { id: 1, storeId: 1, kind: "produit", title: "Assortiment de pâtisseries du jour", qty: 12, left: 10, normal: 18, price: 8, serves: 2, selectable: true, contents: [{ id: "tartelette", name: "Tartelette aux amandes", normal: 9, price: 4 }, { id: "millefeuille", name: "Part de millefeuille", normal: 9, price: 4 }], recipes: ["Émietter la tartelette sur un yaourt nature pour un dessert rapide.", "Servir le millefeuille avec des fruits frais pour un goûter gourmand."], pickup: "20:30", dist: 1.2, extra: "Amandes, gluten. Fait ce matin.", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=85" },
  { id: 2, storeId: 2, kind: "plat", title: "Couscous à l'agneau (portion)", qty: 6, left: 5, normal: 22, price: 11, serves: 1, contents: [{ id: "couscous", name: "Semoule et légumes", normal: 12, price: 6 }, { id: "agneau", name: "Agneau en sauce", normal: 10, price: 5 }], recipes: ["Réchauffer doucement à la casserole avec une cuillère d’eau.", "S’il reste de la semoule, la mélanger le lendemain à des légumes poêlés."], pickup: "21:00", dist: 2.8, extra: "Gluten. Préparé ce midi, à consommer ce soir.", image: "https://images.unsplash.com/photo-1778850790390-c1ba244fbc85?auto=format&fit=crop&w=1000&q=85" },
  { id: 3, storeId: 3, kind: "produit", title: "Yaourts nature x6", qty: 20, left: 17, normal: 4.5, price: 2.2, serves: 6, contents: [{ id: "yaourts", name: "Lot de 6 yaourts nature", normal: 4.5, price: 2.2 }], recipes: ["Ajouter des fruits coupés et un peu de miel.", "Utiliser le yaourt comme base d’une sauce fraîche aux herbes."], pickup: "20:00", dist: 3.4, extra: "Rayon frais · DLC demain", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1000&q=85" },
  { id: 4, storeId: 4, kind: "produit", title: "Pain de mie complet", qty: 15, left: 11, normal: 2.8, price: 1.4, serves: 4, contents: [{ id: "pain-mie", name: "Pain de mie complet", normal: 2.8, price: 1.4 }], recipes: ["Préparer un croque-monsieur avec le fromage qu’il vous reste.", "Faire griller les dernières tranches pour accompagner une soupe."], pickup: "20:30", dist: 1.9, extra: "Rayon boulangerie · DLC aujourd'hui", image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=1000&q=85" },
  { id: 5, storeId: 1, kind: "produit", title: "Croissants et pains au chocolat", qty: 10, left: 8, normal: 12, price: 5, serves: 2, selectable: true, contents: [{ id: "croissant", name: "Croissant", normal: 6, price: 2.5 }, { id: "pain-chocolat", name: "Pain au chocolat", normal: 6, price: 2.5 }], recipes: ["Couper les croissants et les garnir de fromage ou de confiture.", "Réchauffer quelques minutes les pains au chocolat pour le goûter."], pickup: "20:45", dist: 1.2, extra: "Viennoiseries du jour. Contient du gluten et du beurre.", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=85" },
  { id: 6, storeId: 2, kind: "plat", title: "Salade tunisienne (portion)", qty: 8, left: 6, normal: 14, price: 7, serves: 1, contents: [{ id: "salade", name: "Salade tunisienne préparée", normal: 14, price: 7 }], recipes: ["Servir avec du pain grillé pour un repas léger.", "Ajouter un œuf dur ou des olives pour en faire un repas complet."], pickup: "21:00", dist: 2.8, extra: "Préparée aujourd'hui avec des légumes frais.", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=85" },
  { id: 7, storeId: 3, kind: "produit", title: "Panier de fruits de saison", qty: 9, left: 7, normal: 10, price: 5, serves: 3, selectable: true, contents: [{ id: "pommes", name: "Pommes", normal: 3, price: 1.5 }, { id: "bananes", name: "Bananes", normal: 3, price: 1.5 }, { id: "oranges", name: "Oranges", normal: 4, price: 2 }], recipes: ["Salade de fruits avec les pommes, bananes et oranges.", "Compote anti-gaspi avec les fruits bien mûrs.", "Smoothie aux fruits avec un yaourt nature."], pickup: "20:30", dist: 3.4, extra: "Sélection de fruits frais à consommer rapidement.", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=85" },
  { id: 8, storeId: 4, kind: "produit", title: "Pain complet frais", qty: 12, left: 9, normal: 3.5, price: 1.8, serves: 4, contents: [{ id: "pain-complet", name: "Pain complet", normal: 3.5, price: 1.8 }], recipes: ["Préparer des tartines avec les légumes ou le fromage restants.", "Faire des croûtons maison pour une soupe."], pickup: "20:30", dist: 1.9, extra: "Rayon boulangerie · préparé aujourd'hui.", image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=1000&q=85" },
  { id: 9, storeId: 3, kind: "produit", title: "Panier d'épicerie salée", qty: 8, left: 7, normal: 18, price: 9, serves: 3, selectable: true, contents: [{ id: "pates", name: "Paquet de pâtes", normal: 6, price: 3 }, { id: "riz", name: "Paquet de riz", normal: 6, price: 3 }, { id: "tomates", name: "Conserve de tomates", normal: 6, price: 3 }], recipes: ["Pâtes à la tomate avec les herbes disponibles.", "Riz sauté avec les légumes qui restent dans le réfrigérateur."], pickup: "20:30", dist: 3.4, extra: "Pâtes, riz et conserves. Produits secs à longue conservation.", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=85" },
  { id: 10, storeId: 4, kind: "produit", title: "Panier petit-déjeuner", qty: 7, left: 6, normal: 16, price: 8, serves: 3, selectable: true, contents: [{ id: "cereales", name: "Céréales", normal: 6, price: 3 }, { id: "biscuits", name: "Biscuits", normal: 5, price: 2.5 }, { id: "confiture", name: "Confiture", normal: 5, price: 2.5 }], recipes: ["Bol de céréales avec un yaourt et des fruits frais.", "Tartines de confiture accompagnées de fruits de saison."], pickup: "20:30", dist: 1.9, extra: "Biscuits, céréales et confiture. DLC indiquée sur chaque produit.", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=85" },
  { id: 11, storeId: 3, kind: "produit", title: "Panier goûter sucré", qty: 6, left: 5, normal: 14, price: 7, serves: 2, selectable: true, contents: [{ id: "biscuits-choco", name: "Biscuits au chocolat", normal: 7, price: 3.5 }, { id: "fruits-secs", name: "Mélange de fruits secs", normal: 7, price: 3.5 }], recipes: ["Mélanger les fruits secs aux biscuits émiettés pour un dessert croustillant.", "Servir les fruits secs avec un yaourt ou un fruit frais."], pickup: "20:00", dist: 3.4, extra: "Biscuits et douceurs emballés. À conserver au sec.", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=85" },
  { id: 12, storeId: 4, kind: "produit", title: "Panier de produits essentiels", qty: 10, left: 8, normal: 20, price: 10, serves: 3, selectable: true, contents: [{ id: "lentilles", name: "Lentilles", normal: 7, price: 3.5 }, { id: "huile", name: "Huile", normal: 7, price: 3.5 }, { id: "thon", name: "Conserve de thon", normal: 6, price: 3 }], recipes: ["Salade de lentilles et thon avec les légumes disponibles.", "Assaisonner les lentilles avec un filet d’huile et des épices."], pickup: "21:00", dist: 1.9, extra: "Sélection de produits d'épicerie non réfrigérés.", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=85" },
].map((offer) => ({
  ...offer,
  period: "night",
  expiresAt: (() => {
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    return midnight.toISOString();
  })(),
})).concat([
  { id: 13, storeId: 1, kind: "produit", title: "Tarte aux pommes du jour", qty: 8, left: 8, normal: 7, price: 7, serves: 4, period: "day", contents: [{ id: "tarte-pommes", name: "Part de tarte aux pommes", normal: 3.5, price: 3.5 }], pickup: "11:30", dist: 1.2, extra: "Préparée ce matin · prix normal", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=85" },
  { id: 14, storeId: 2, kind: "plat", title: "Plat du jour : salade fraîche", qty: 6, left: 6, normal: 14, price: 14, serves: 2, period: "day", contents: [{ id: "salade-jour", name: "Salade fraîche", normal: 8, price: 8 }, { id: "pain-jour", name: "Pain maison", normal: 3, price: 3 }, { id: "dessert-jour", name: "Dessert du jour", normal: 3, price: 3 }], pickup: "13:30", dist: 2.8, extra: "Préparé ce matin · prix normal", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=85" },
  { id: 15, storeId: 3, kind: "produit", title: "Fruits de saison", qty: 10, left: 10, normal: 9, price: 9, serves: 3, period: "day", contents: [{ id: "pommes-jour", name: "Pommes", normal: 3, price: 3 }, { id: "bananes-jour", name: "Bananes", normal: 3, price: 3 }, { id: "oranges-jour", name: "Oranges", normal: 3, price: 3 }], pickup: "14:00", dist: 3.4, extra: "Sélection du jour · prix normal", image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=85" },
]);
const FOOD_IMAGES = {
  pastries: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=85",
  meal: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=85",
  groceries: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=85",
};
const OFFER_CATEGORIES = [
  ["all", "Tout", "✨"],
  ["bakery", "Boulangerie & pâtisseries", "🥐"],
  ["meals", "Repas", "🍽️"],
  ["fresh", "Produits frais", "🥛"],
  ["grocery", "Épicerie", "🛒"],
];
const RECIPE_SUGGESTIONS = [
  { title: "Salade de fruits de saison", ingredients: ["pomme", "banane", "orange"], description: "Coupez les fruits disponibles en morceaux et mélangez-les. À servir frais." },
  { title: "Smoothie fruit et yaourt", ingredients: ["yaourt", "pomme"], description: "Mixez un yaourt avec des fruits mûrs et un peu d’eau ou de lait." },
  { title: "Pâtes à la tomate", ingredients: ["pate", "tomate"], description: "Réchauffez la tomate, assaisonnez selon vos goûts et mélangez avec les pâtes cuites." },
  { title: "Tartines anti-gaspi", ingredients: ["pain"], description: "Faites griller le pain et garnissez-le avec les restes disponibles." },
];
const normalizeFoodText = (value) => String(value || "")
  .toLocaleLowerCase("fr")
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "");
const offerCategory = (offer) => {
  if (offer.kind === "plat") return "meals";
  const text = `${offer.title} ${offer.extra || ""}`.toLocaleLowerCase("fr");
  if (/(pain|boulangerie|pâtisserie|patisserie|viennoiserie|croissant)/.test(text)) return "bakery";
  if (/(yaourt|lait|fromage|frais|crème)/.test(text)) return "fresh";
  return "grocery";
};
const contentStock = (offer, item) => offer.itemStocks?.[item.id] ?? offer.left;
const hasProductChoices = (offer) => Boolean(offer?.contents?.length);
const offerStock = (offer) => hasProductChoices(offer)
  ? Math.max(0, ...offer.contents.map((item) => contentStock(offer, item)))
  : offer.left;
const orderPrice = (order, offer) => order.totalPrice ?? offer.price * order.qty;
const orderSavings = (order, offer) => order.totalNormal !== undefined
  ? order.totalNormal - orderPrice(order, offer)
  : (offer.normal - offer.price) * order.qty;
const orderProductCount = (order) => order.productCount ?? order.qty;
const distanceKm = (from, to) => {
  const radians = (degrees) => (degrees * Math.PI) / 180;
  const [latitude, longitude] = from;
  const [targetLatitude, targetLongitude] = to;
  const latitudeDelta = radians(targetLatitude - latitude);
  const longitudeDelta = radians(targetLongitude - longitude);
  const value = Math.sin(latitudeDelta / 2) ** 2
    + Math.cos(radians(latitude)) * Math.cos(radians(targetLatitude)) * Math.sin(longitudeDelta / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value));
};

const ORDERS0 = [
  { id: 1, offerId: 1, name: "Amel", phone: "20 111 222", qty: 2, code: "4821", status: "retiré" },
  { id: 2, offerId: 2, name: "Karim", phone: "55 333 444", qty: 1, code: "7310", status: "retiré" },
  { id: 3, offerId: 3, name: "Rim", phone: "98 765 432", qty: 3, code: "1096", status: "réservé" },
  { id: 4, offerId: 4, name: "Sami", phone: "22 909 080", qty: 4, code: "5567", status: "retiré" },
];
const STORAGE_KEYS = {
  offers: "secondserve.offers.v1",
  orders: "secondserve.orders.v1",
  stores: "secondserve.stores.v1",
  admin: "secondserve.admin.v1",
  accounts: "secondserve.accounts.v1",
};
const isStoredOffer = (offer) => offer && typeof offer === "object"
  && (typeof offer.id === "number" || typeof offer.id === "string")
  && Number.isFinite(offer.storeId)
  && typeof offer.title === "string"
  && ["qty", "left", "normal", "price"].every((key) => Number.isFinite(offer[key]))
  && (!offer.contents || (Array.isArray(offer.contents) && offer.contents.every((item) => item && typeof item.name === "string")));
const isStoredStore = (store) => store && typeof store === "object"
  && (typeof store.id === "number" || typeof store.id === "string")
  && typeof store.name === "string"
  && typeof store.city === "string"
  && typeof store.area === "string"
  && Object.hasOwn(KIND, store.kind)
  && typeof store.active === "boolean"
  && typeof store.verified === "boolean"
  && ["address", "phone", "hours", "pickupInfo"].every((key) => store[key] === undefined || typeof store[key] === "string");
const isStoredOrder = (order) => order && typeof order === "object"
  && (typeof order.id === "number" || typeof order.id === "string")
  && (typeof order.offerId === "number" || typeof order.offerId === "string")
  && typeof order.name === "string"
  && typeof order.phone === "string"
  && Number.isFinite(order.qty)
  && ["réservé", "retiré", "accepté", "refusé", "annulé"].includes(order.status);
const isStoredAdminRecord = (record) => record && typeof record === "object"
  && typeof record.id === "string"
  && record.type === "client"
  && record.suspended === true;
const isStoredAccount = (account) => account && typeof account === "object"
  && typeof account.id === "string"
  && typeof account.firstName === "string"
  && typeof account.lastName === "string"
  && typeof account.email === "string"
  && account.email === account.email.toLocaleLowerCase("fr")
  && typeof account.phone === "string"
  && typeof account.password === "string"
  && account.password.length >= 8
  && ["client", "merchant"].includes(account.role);
const readStoredArray = (key, fallback, isValid, label) => {
  if (typeof window === "undefined") return { value: fallback, error: "Le stockage local n’est pas disponible dans cet environnement.", canPersist: false, raw: null };
  let raw = null;
  try {
    raw = window.localStorage.getItem(key);
    if (raw === null) return { value: fallback, error: "", canPersist: true, raw };
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.every(isValid)) {
      throw new Error(`Le format des ${label} enregistrés n’est pas reconnu.`);
    }
    return { value: parsed, error: "", canPersist: true, raw };
  } catch (error) {
    console.error(`Impossible de charger les ${label} depuis localStorage.`, error);
    return {
      value: fallback,
      error: "Les données enregistrées dans ce navigateur sont illisibles; elles n’ont pas été remplacées.",
      canPersist: false,
      raw,
    };
  }
};
const currentStoredValue = (key, expectedRaw, label, scope) => {
  try {
    if (typeof window === "undefined") throw new Error("Le stockage local n’est pas disponible.");
    const raw = window.localStorage.getItem(key);
    if (raw !== expectedRaw) {
      return {
        ok: false,
        scope,
        error: `Les données ${label} ont changé depuis leur chargement. Rechargez la page avant de réessayer; aucune modification n’a été appliquée.`,
      };
    }
    return { ok: true, raw };
  } catch (error) {
    console.error(`Impossible de vérifier les ${label} dans localStorage.`, error);
    return {
      ok: false,
      scope,
      error: `Impossible de vérifier les ${label} dans ce navigateur; aucune modification n’a été appliquée.`,
    };
  }
};
const writeStoredArray = (key, value, label, expectedRaw, scope) => {
  const current = currentStoredValue(key, expectedRaw, label, scope);
  if (!current.ok) return current;
  try {
    const raw = JSON.stringify(value);
    window.localStorage.setItem(key, raw);
    return { ok: true, raw };
  } catch (error) {
    console.error(`Impossible d’enregistrer les ${label} dans localStorage.`, error);
    return {
      ok: false,
      scope,
      error: `Impossible d’enregistrer les ${label} dans ce navigateur; aucune modification n’a été appliquée.`,
    };
  }
};
const writeOfferOrderSnapshot = (offers, orders, expectedOffersRaw, expectedOrdersRaw, operation) => {
  const currentOffers = currentStoredValue(STORAGE_KEYS.offers, expectedOffersRaw, "offres", "offers");
  if (!currentOffers.ok) return currentOffers;
  const currentOrders = currentStoredValue(STORAGE_KEYS.orders, expectedOrdersRaw, "réservations", "orders");
  if (!currentOrders.ok) return currentOrders;

  let offersRaw;
  let ordersRaw;
  let offersWritten = false;
  try {
    offersRaw = JSON.stringify(offers);
    ordersRaw = JSON.stringify(orders);
    window.localStorage.setItem(STORAGE_KEYS.offers, offersRaw);
    offersWritten = true;
    window.localStorage.setItem(STORAGE_KEYS.orders, ordersRaw);
    return { ok: true, offersRaw, ordersRaw };
  } catch (error) {
    console.error("Impossible d’enregistrer ensemble la réservation et le stock.", error);
    let rollbackFailed = false;
    if (offersWritten) {
      try {
        if (currentOffers.raw === null) window.localStorage.removeItem(STORAGE_KEYS.offers);
        else window.localStorage.setItem(STORAGE_KEYS.offers, currentOffers.raw);
      } catch (rollbackError) {
        rollbackFailed = true;
        console.error("Impossible de restaurer le stock après l’échec de la réservation.", rollbackError);
      }
    }
    return {
      ok: false,
      scope: rollbackFailed ? "both" : "orders",
      error: rollbackFailed
        ? operation === "la réservation"
          ? "La réservation a échoué et le navigateur n’a pas pu restaurer toutes les données. Ne réessayez pas avant d’avoir vérifié le stock et les réservations."
          : `L’enregistrement de ${operation} a échoué et le navigateur n’a pas pu restaurer toutes les données. Vérifiez le stock et les réservations avant toute nouvelle opération.`
        : operation === "la réservation"
          ? "Impossible d’enregistrer la réservation; aucune réservation n’a été créée et le stock initial a été conservé."
          : `Impossible d’enregistrer ${operation}; aucune modification n’a été appliquée et le stock initial a été conservé.`,
    };
  }
};
const localDateOffset = (days) => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};
const demoExpiryDate = (description = "") => {
  if (/DLC aujourd'hui/i.test(description)) return localDateOffset(0);
  if (/DLC demain/i.test(description)) return localDateOffset(1);
  return "";
};
const mentionedAllergens = (description = "") => {
  const allergens = [];
  if (/gluten/i.test(description)) allergens.push("Gluten");
  if (/amandes?/i.test(description)) allergens.push("Amandes");
  if (/fruits à coque/i.test(description)) allergens.push("Fruits à coque");
  if (/\b(beurre|laits?|yaourts?|fromages?|crèmes?)\b/i.test(description)) allergens.push("Lait");
  return [...new Set(allergens)];
};
const formatDate = (value) => {
  if (!value) return "Non renseignée";
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return Number.isNaN(date.getTime()) ? "Non renseignée" : new Intl.DateTimeFormat("fr-FR").format(date);
};
const formatDateTime = (value) => {
  if (!value) return "Date non disponible";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Date non disponible"
    : new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short" }).format(date);
};
const REPORTS0 = [
  { id: 1, storeId: 4, text: "Pain de mie légèrement sec au retrait.", open: true },
  { id: 2, storeId: 5, text: "Commerce fermé à l'heure de retrait.", open: true },
];
const MANAGER_NOW = Date.now();
const MANAGER_TODAY = new Date(MANAGER_NOW);
MANAGER_TODAY.setHours(0, 0, 0, 0);
const MANAGER_DATE_KEY = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const MANAGER_SALES_DAYS = Array.from({ length: 7 }, (_, index) => {
  const date = new Date(MANAGER_TODAY.getTime());
  date.setDate(date.getDate() - (6 - index));
  return { key: MANAGER_DATE_KEY(date), label: new Intl.DateTimeFormat("fr-FR", { weekday: "short" }).format(date).replace(".", "") };
});
const dt = (n) => `${(+n).toFixed(1).replace(".", ",")} DT`;
const KG_PAR_PRODUIT = 0.4; // hypothèse d'estimation, à ajuster

/* ───────── Styles ───────── */
const CSS = `
.app{--sage:#5b765f;--sage-dark:#405844;--sage-soft:#e6eee3;--terracotta:#a45d43;--terracotta-soft:#f3e5dc;--beige:#eee6d9;--green:var(--sage);--green-dark:var(--sage-dark);--green-soft:var(--sage-soft);--pink:var(--terracotta-soft);--pink-deep:var(--terracotta);--mauve:var(--terracotta);--mauve-soft:var(--terracotta-soft);--blue:var(--beige);--blue-deep:#876b53;--cream:#faf6ee;--ink:#2e3b32;--mute:#70786f;--line:#e8e0d2;--bad:#a94642;
 color:var(--ink);background:radial-gradient(ellipse at 8% 0%,rgba(230,238,227,.8),transparent 32rem),radial-gradient(ellipse at 95% 15%,rgba(243,229,220,.58),transparent 28rem),var(--cream);min-height:100vh;font-family:"Avenir Next",Avenir,"Segoe UI",sans-serif;line-height:1.5}
.app *{box-sizing:border-box}
.top{position:relative;background:linear-gradient(180deg,#edf7ee 0%,#edf7ee 100%);border-bottom:1px solid #dfeee1;padding:16px 20px 0;box-shadow:0 4px 16px rgba(42,78,57,.035)}
.top-head{display:flex;align-items:center;justify-content:space-between;gap:18px;padding-bottom:12px}.top-brand{min-width:0}
.top h1{display:flex;align-items:center;gap:2px;margin:0;color:var(--green-dark);font-family:Georgia,"Times New Roman",serif;font-size:26px;line-height:1.2;font-weight:700}
.top h1::before{content:"";width:14px;height:22px;border-radius:100% 0 100% 0;background:linear-gradient(145deg,#a7d29a 0 42%,var(--green) 43%);transform:rotate(-24deg);box-shadow:8px 5px 0 -2px var(--pink)}
.top p{margin:5px 0 14px 24px;color:#527760;font-size:13px}
.top-actions{display:flex;flex:0 0 auto;align-items:center;gap:8px}
.top-action{display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:8px 14px;border:1px solid #dce6dc;border-radius:8px;background:rgba(255,255,255,.72);color:var(--green-dark);font:inherit;font-size:13px;font-weight:700;text-decoration:none;cursor:pointer;transition:background .18s,border-color .18s,transform .18s}
.top-action:hover{transform:translateY(-1px);border-color:#a9c9ad;background:var(--green-soft)}.top-action.primary{border-color:#cee1d0;background:#dfeee2;color:var(--green-dark)}.top-action.primary:hover{background:#d5e9d7}
.top-action svg{width:18px;height:18px;flex:0 0 18px}
.roles{display:flex;gap:6px;overflow-x:auto;scrollbar-width:thin;scrollbar-color:#c9dbc9 transparent}
.roles button{flex:0 0 auto;background:transparent;border:0;color:var(--mute);padding:10px 14px;font:inherit;font-size:13px;cursor:pointer;border-bottom:3px solid transparent;white-space:nowrap;transition:color .18s,background .18s}
.roles button:hover{color:var(--green-dark);background:rgba(226,240,228,.5)}
.roles button.on{color:var(--green-dark);border-color:var(--green);font-weight:700}
.roles button:focus-visible,.btn:focus-visible,.chip:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #a8c9d8;outline-offset:2px}
.page{padding:28px 20px 48px;max-width:1120px;margin:0 auto;animation:arrive .35s ease-out both}.phone{max-width:520px}
.client-page{max-width:1440px;width:100%;padding-inline:clamp(16px,3vw,44px)}
.client-intro{display:flex;align-items:center;justify-content:space-between;gap:20px;margin:0 0 16px;padding:22px 24px;border:1px solid #e5ddcf;border-radius:18px;background:linear-gradient(120deg,#f2eadc 0%,#edf2e8 100%)}
.client-intro-copy{min-width:0}
.client-eyebrow{margin:0 0 5px;color:var(--terracotta);font-size:11px;font-weight:800;letter-spacing:1.2px;text-transform:uppercase}
.client-intro h2{margin:0 0 5px;color:var(--green-dark);font-family:Georgia,"Times New Roman",serif;font-size:29px;line-height:1.2}
.client-intro p:last-child{margin:0;color:#626e62;font-size:14px}
.client-demo-pill{display:inline-flex;flex:0 0 auto;align-items:center;gap:7px;padding:8px 12px;border:1px solid #d6dfcd;border-radius:999px;background:rgba(255,255,255,.65);color:var(--green-dark);font-size:12px;font-weight:750}
.client-demo-pill::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--terracotta)}
.client-search-panel{margin-bottom:18px;padding:17px;border:1px solid #e8e0d2;border-radius:16px;background:rgba(255,255,255,.78);box-shadow:0 8px 22px rgba(67,74,59,.055)}
.top .top-slogan{margin-top:-10px;color:var(--green-dark);font-family:Georgia,"Times New Roman",serif;font-size:14px;font-style:italic;font-weight:700}
.client-search-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;margin-bottom:16px}
.client-price-filters{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;max-width:440px;margin:0 0 16px}
.client-price-filters label{margin:0}
.client-price-filters input{margin-top:4px}
.client-search-panel .client-price-filters{margin-bottom:0}
.client-results-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:4px 0 14px}
.client-results-title{display:flex;align-items:center;flex-wrap:wrap;gap:10px}
.client-results-heading .client-offers-heading{margin:0}
.client-results-count{padding:4px 10px;border-radius:999px;background:var(--green-soft);color:var(--green-dark);font-size:12px;font-weight:750}
.client-clear-filters{padding:7px 11px;border:1px solid #d9c9b9;border-radius:9px;background:#fff;color:var(--terracotta);font:inherit;font-size:12px;font-weight:750;cursor:pointer}
.client-clear-filters:hover{border-color:var(--terracotta);background:var(--terracotta-soft)}
.demo-notice{max-width:1440px;margin:12px auto;padding:9px 16px;border:1px solid #d6dfc9;border-radius:8px;background:#f2f4e8;color:#526044;font-size:13px}
.storage-warning{max-width:1440px;margin:8px auto;padding:10px 16px;border:1px solid #e8c1a8;border-radius:8px;background:#fff0e8;color:#8a4228;font-size:13px}
.client-location-controls{display:flex;align-items:center;gap:8px}
.client-search-field,.client-location{display:flex;min-width:0;align-items:center;gap:12px;height:58px;padding:0 16px;border:1px solid #d8e8dc;border-radius:14px;background:#fff;box-shadow:0 4px 12px rgba(32,84,55,.07)}
.client-search-field svg,.client-location svg{flex:0 0 22px;width:22px;height:22px;color:var(--green)}
.client-search-field input{height:100%;padding:0;border:0;background:transparent;box-shadow:none;font-size:16px}
.client-search-field input:focus{border:0;box-shadow:none;outline:0}
.client-location{max-width:260px;padding-right:12px}.client-location select{min-width:0;padding:0 20px 0 0;border:0;background:transparent;box-shadow:none;color:var(--ink);font-size:14px;font-weight:650}
.client-location select:focus{border:0;box-shadow:none;outline:0}
.location-gps{display:inline-flex;flex:0 0 auto;align-items:center;justify-content:center;gap:8px;height:58px;padding:0 15px;border:1px solid #d8e8dc;border-radius:14px;background:#fff;color:var(--green-dark);font:inherit;font-size:13px;font-weight:700;cursor:pointer;box-shadow:0 4px 12px rgba(32,84,55,.07)}
.location-gps:hover,.location-gps.active{border-color:#9fc9a5;background:var(--green-soft)}
.location-gps:disabled{cursor:wait;opacity:.7}
.location-status{grid-column:1 / -1;margin:-8px 0 14px}
.location-error{margin:-8px 0 14px;padding:10px 12px;border-radius:8px;background:#f8e1e4;color:#983b48;font-size:13px}
.location-radius{display:inline-flex;align-items:center;gap:8px;margin:0 0 0 10px;color:var(--green-dark);font-weight:700}
.location-radius select{width:auto;padding:5px 8px}
.client-categories{display:flex;gap:9px;overflow-x:auto;margin:0 -2px 24px;padding:2px 2px 8px;scrollbar-width:thin;scrollbar-color:#c9dbc9 transparent}
.category-button{display:inline-flex;flex:0 0 auto;align-items:center;gap:9px;min-height:48px;padding:8px 16px;border:1px solid transparent;border-radius:999px;background:#fff;color:#495b57;font:inherit;font-size:14px;font-weight:650;white-space:nowrap;cursor:pointer;box-shadow:0 2px 8px rgba(38,70,51,.04);transition:background .18s,color .18s,transform .18s}
.category-button:hover{transform:translateY(-1px);border-color:#cfe1d1}.category-button.active{background:var(--green-dark);color:#fff;box-shadow:0 5px 12px rgba(64,88,68,.2)}
.category-icon{display:inline-grid;width:25px;height:25px;place-items:center;font-size:19px}
.partner-section{margin:0 0 24px}.partner-heading{margin:0 0 12px;color:var(--ink);font-size:19px;font-weight:750}
.partner-list{display:flex;gap:16px;overflow-x:auto;padding:2px 2px 10px;scrollbar-width:thin;scrollbar-color:#d4dfd6 transparent}
.partner{display:flex;flex:0 0 112px;flex-direction:column;align-items:center;gap:8px;text-align:center}
.partner-logo{display:grid;width:78px;height:78px;place-items:center;border:1px solid #e8e9e4;border-radius:50%;background:#fff;color:#127d65;box-shadow:0 3px 8px rgba(35,53,44,.12);font-family:Georgia,"Times New Roman",serif;font-size:20px;font-weight:800}
.partner:nth-child(4n + 2) .partner-logo{color:#b3203d}.partner:nth-child(4n + 3) .partner-logo{color:#695278}.partner:nth-child(4n) .partner-logo{color:#a56a35}
.partner-name{max-width:112px;color:var(--mute);font-size:11px;font-weight:650;line-height:1.25}
.client-metrics{grid-template-columns:repeat(2,minmax(0,1fr));max-width:560px}
.impact-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
.impact-kpi{min-height:138px}
.impact-kpi b{font-size:30px}
.impact-card{padding:20px}
.impact-card h3{margin:0 0 8px;color:var(--ink);font-size:18px}
.contribution-card{background:linear-gradient(135deg,#f2f8ef,#fff);border-color:#cfe3d0}
.contribution-heading{display:flex;align-items:center;justify-content:space-between;gap:12px}
.contribution-emoji{display:grid;flex:0 0 46px;width:46px;height:46px;place-items:center;border-radius:50%;background:#e2f0e4;font-size:25px}
.contribution-value{display:block;margin:8px 0;color:var(--green-dark);font-size:34px;font-weight:800;line-height:1.1}
.contribution-progress{height:14px;margin:12px 0;overflow:hidden;border-radius:999px;background:#e8eee6}
.contribution-progress i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#a8d39b,var(--green));transition:width .3s}
.contribution-encouragement{margin:8px 0 0;color:var(--green-dark);font-weight:700}
.impact-progress{height:13px;margin:14px 0 8px;overflow:hidden;border-radius:999px;background:#edf1eb}
.impact-progress i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#8cbe8d,var(--green));transition:width .3s}
.impact-orders{display:grid;gap:10px}
.impact-order{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 14px;align-items:center;padding:12px 0;border-bottom:1px solid var(--line)}
.impact-order:last-child{border-bottom:0}
.impact-order small{display:block;color:var(--mute);font-size:12px}
.client-notifications{padding:18px 20px;border:1px solid #e4d8c8;background:linear-gradient(125deg,#fffaf3,#f1f5ed)}
.client-notifications h3{margin:0;color:var(--green-dark);font-size:17px}
.client-notification-list{display:grid;gap:9px;margin:12px 0 0;padding:0;list-style:none}
.client-notification{display:grid;grid-template-columns:10px minmax(0,1fr);gap:10px;align-items:start;padding:11px 12px;border:1px solid #e7e1d6;border-radius:11px;background:rgba(255,255,255,.78)}
.client-notification-dot{width:9px;height:9px;margin-top:6px;border-radius:50%;background:var(--terracotta)}
.client-notification.is-collected .client-notification-dot{background:var(--green)}
.client-notification p{margin:0;color:var(--ink);font-size:13px}
.client-notification small{display:block;margin-top:3px;color:var(--mute);font-size:11px}
.client-history-order{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px 16px;align-items:start;padding:14px 0;border-bottom:1px solid var(--line)}
.client-history-order:last-child{border-bottom:0}
.client-history-order-meta{display:flex;flex-wrap:wrap;gap:4px 12px;margin-top:5px;color:var(--mute);font-size:12px}
.client-history-order-code{color:var(--terracotta);font-weight:750}
.client-history-savings{color:var(--green-dark);font-weight:750}
.client-history-status{align-self:start}
.impact-favorite{display:inline-flex;align-items:center;gap:8px;padding:9px 13px;border-radius:999px;background:var(--green-soft);color:var(--green-dark);font-weight:700}
.client-offers-heading{margin:4px 0 14px;color:var(--ink);font-size:22px}
.client-periods{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}
.client-period-note{margin:-8px 0 16px}
.client-filter-row{display:flex;align-items:end;justify-content:flex-end;margin-bottom:14px}
.client-filter-row>div{width:min(100%,230px)}
.offer-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr));gap:16px}
.offer-card{display:flex;flex-direction:column;overflow:hidden;padding:0;border-color:#e7dfd2;border-radius:15px;box-shadow:0 5px 16px rgba(64,74,57,.055);transition:transform .2s,box-shadow .2s}
.offer-card:hover{transform:translateY(-3px);box-shadow:0 14px 30px rgba(64,74,57,.14)}
.offer-photo{position:relative;overflow:hidden;background:var(--green-soft);aspect-ratio:16 / 10}
.offer-photo img,.offer-detail-image{display:block;width:100%;height:100%;object-fit:cover}
.offer-photo img{transition:transform .35s}.offer-card:hover .offer-photo img{transform:scale(1.035)}
.offer-discount{position:absolute;top:12px;right:12px}
.offer-content{display:flex;flex:1;flex-direction:column;padding:15px}
.basket-note{margin:0 0 8px;padding:10px 12px;border-radius:7px;background:#f2f7f0;color:#527760;font-size:13px}
.offer-serves{display:flex;align-items:center;gap:10px;margin:14px 0;padding:12px 14px;border:1px solid #cfe3d0;border-radius:9px;background:#f2f7f0;color:var(--green-dark)}
.offer-food-details{margin:14px 0;padding:12px 14px;border:1px solid #e3e8dc;border-radius:8px;background:#fbfcf8}
.offer-food-details h3{margin:0 0 8px}
.offer-food-details p{margin:5px 0}
.offer-serves-icon{display:grid;flex:0 0 38px;width:38px;height:38px;place-items:center;border-radius:50%;background:#dceedd;font-size:20px}
.offer-serves-label{display:block;color:var(--mute);font-size:12px;font-weight:600}
.offer-serves strong{font-size:16px}
.basket-contents{display:grid;gap:8px;margin:8px 0 14px}
.basket-content{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:10px;align-items:center;padding:10px 12px;border:1px solid var(--line);border-radius:8px;background:#fff}
.basket-content label{display:flex;align-items:center;gap:9px;margin:0;color:var(--ink);font-size:14px;cursor:pointer}
.basket-content input[type="checkbox"]{width:17px;height:17px;margin:0;accent-color:var(--green)}
.basket-content .mute{white-space:nowrap}
.basket-choice{display:grid;gap:10px;margin:14px 0;padding:14px;border:1px solid var(--line);border-radius:9px;background:#fbfcf9}
.basket-choice legend{padding:0 6px;color:var(--green-dark);font-weight:750}
.basket-mode{display:flex;align-items:center;gap:9px;margin:0;color:var(--ink);font-size:14px;cursor:pointer}
.basket-mode input[type="radio"]{width:17px;height:17px;margin:0;accent-color:var(--green)}
.basket-form-contents{margin:4px 0 0 25px}
.basket-recipes{margin:8px 0 0;padding-left:20px;color:var(--mute);font-size:13px}
.basket-recipes li+li{margin-top:5px}
.basket-total{font-size:17px;color:var(--green-dark)}
.offer-content h3{margin:10px 0 4px;color:var(--ink);font-size:17px;line-height:1.3}
.offer-bottom{margin-top:auto;padding-top:15px}
.offer-price-caption{display:block;margin-bottom:1px;color:var(--mute);font-size:10px;font-weight:700;letter-spacing:.35px;text-transform:uppercase}
.offer-price-comparison{display:flex;align-items:end;gap:10px;flex-wrap:wrap;margin:8px 0}
.offer-price-initial{color:var(--mute);font-size:13px}
.offer-detail-price{display:flex;align-items:end;gap:18px;flex-wrap:wrap;margin:14px 0}
.offer-detail-price .new{font-size:26px}
.offer-detail-price .old{margin-left:0}
.offer-detail-image{height:auto;max-height:380px;aspect-ratio:16 / 8;border-radius:6px;margin-bottom:16px;background:var(--green-soft)}
.page h2{font-family:Georgia,"Times New Roman",serif;color:var(--mauve);font-size:26px;line-height:1.2;letter-spacing:0}
.sub{display:flex;gap:8px;margin-bottom:18px;flex-wrap:wrap}
.chip{border:1px solid var(--line);background:rgba(255,255,255,.78);color:var(--mute);border-radius:999px;padding:8px 15px;font:inherit;font-size:13px;cursor:pointer;transition:all .18s}
.chip:hover{border-color:#b8d1bd;color:var(--mauve)}
.chip.on{background:var(--green);color:#fff;border-color:var(--green);box-shadow:0 3px 8px rgba(40,115,76,.15)}
.card{background:rgba(255,255,255,.9);border:1px solid var(--line);border-radius:8px;padding:16px;margin-bottom:12px;box-shadow:0 5px 18px rgba(45,72,54,.045)}
.row{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;margin-bottom:18px}
.kpi{background:linear-gradient(135deg,rgba(255,255,255,.96),rgba(245,249,243,.92));border:1px solid var(--line);border-left:4px solid #a8c99b;border-radius:7px;padding:13px 15px;min-width:0}
.kpi:nth-child(4n + 2){border-left-color:#c78768}.kpi:nth-child(4n + 3){border-left-color:#9caf91}.kpi:nth-child(4n){border-left-color:#c7b89d}
.kpi b{display:block;color:var(--mauve);font-size:25px;line-height:1.25;overflow-wrap:anywhere}.kpi span{font-size:13px;color:var(--mute)}
.btn{background:var(--green);color:#fff;border:0;border-radius:7px;padding:10px 16px;font:inherit;font-size:14px;font-weight:700;cursor:pointer;transition:background .18s,transform .18s,box-shadow .18s}
.btn:hover{background:var(--green-dark);box-shadow:0 4px 12px rgba(40,115,76,.18);transform:translateY(-1px)}
.btn.alt{background:var(--mauve)}.btn.alt:hover{background:#854832}.btn.ghost{background:#fff;color:var(--mauve);border:1px solid #b7cfbd}.btn.ghost:hover{background:var(--green-soft);box-shadow:none}.btn.bad{background:var(--bad)}.btn.bad:hover{background:#983b48}
.btn.sm{padding:7px 11px;font-size:13px}
.btn.offer-view{background:#cfe8d2;color:#285c3c}
.btn.offer-view:hover{background:#b8d9be;box-shadow:0 4px 12px rgba(40,115,76,.12)}
.pill{display:inline-block;background:var(--blue);color:var(--ink);border-radius:999px;padding:3px 10px;font-size:12px;font-weight:700;white-space:nowrap}
.pill.g{background:var(--green-soft);color:var(--green-dark)}.pill.r{background:#f8e1e4;color:#983b48}
.old{text-decoration:line-through;color:var(--mute);font-size:13px;margin-left:6px}.new{font-size:20px;font-weight:750;color:var(--mauve)}
label{display:block;font-size:13px;font-weight:600;color:var(--mauve);margin:10px 0 4px}
input,select,textarea{width:100%;padding:10px 11px;border:1px solid #d7dfd8;border-radius:7px;font:inherit;font-size:14px;color:var(--ink);background:#fff;transition:border-color .18s,box-shadow .18s}
input:focus,select:focus,textarea:focus{border-color:#93bca0;box-shadow:0 0 0 3px rgba(169,203,177,.22);outline:none}
textarea{min-height:88px;resize:vertical}
input::placeholder{color:#9aa6a1}
.two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.mute{color:var(--mute);font-size:13px}.ok{background:var(--green-soft);color:var(--mauve);border:1px solid #cfe3d0;border-radius:7px;padding:12px;margin:12px 0}
.code{font-size:34px;letter-spacing:6px;font-weight:700;color:var(--terracotta)}
.reservation-confirmation{border-color:#cbd9c5;border-radius:14px;padding:18px 20px}
.reservation-confirmation-title{display:flex;align-items:center;gap:9px;color:var(--green-dark);font-size:18px}
.reservation-confirmation-title>span{display:grid;width:27px;height:27px;place-items:center;border-radius:50%;background:var(--green-dark);color:#fff;font-size:16px}
.reservation-error{margin:12px 0;padding:11px 12px;border:1px solid #e8b8ad;border-radius:9px;background:#fff2ee;color:#8e352d;font-size:13px}
.bars{display:flex;gap:10px;align-items:flex-end;height:150px;margin-top:10px}
.bars div{flex:1;min-width:0;text-align:center;font-size:12px}.bars i{display:block;background:linear-gradient(180deg,#9fc99e,var(--green));border-radius:5px 5px 0 0;margin-bottom:4px;min-height:3px}
.bars div:nth-child(3n + 2) i{background:linear-gradient(180deg,#e7c6b3,#b76c4c)}.bars div:nth-child(3n) i{background:linear-gradient(180deg,#d9dfcf,#879b7a)}
.merchant-eyebrow{margin:0 0 5px;color:var(--mauve);font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase}
.surplus-row{display:grid;grid-template-columns:minmax(100px,1fr) minmax(90px,2fr) auto;gap:12px;align-items:center;margin:16px 0;font-size:13px}
.surplus-track{height:9px;background:#edf1eb;border-radius:999px;overflow:hidden}.surplus-track i{display:block;height:100%;border-radius:inherit;background:var(--green)}
.surplus-row.pending .surplus-track i{background:var(--mauve)}.surplus-row.available .surplus-track i{background:var(--blue-deep)}
.merchant-summary{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding-top:12px;border-top:1px solid var(--line)}
.merchant-summary span{display:block;color:var(--mute);font-size:12px}.merchant-summary b{color:var(--mauve);font-size:18px}
.dialog-backdrop{position:fixed;z-index:20;inset:0;display:grid;place-items:center;padding:20px;background:rgba(26,45,36,.46);backdrop-filter:blur(3px)}
.action-dialog{width:min(100%,460px);max-height:calc(100vh - 40px);overflow:auto;padding:22px;background:#fff;border:1px solid var(--line);border-radius:12px;box-shadow:0 24px 70px rgba(24,48,34,.24)}
.action-dialog-head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}.action-dialog h2{margin:0;color:var(--mauve);font-family:Georgia,"Times New Roman",serif;font-size:25px;line-height:1.2}
.dialog-close{display:grid;flex:0 0 36px;width:36px;height:36px;place-items:center;border:1px solid var(--line);border-radius:8px;background:#fff;color:var(--mute);cursor:pointer}.dialog-close svg{width:18px;height:18px}
.action-dialog form{margin-top:8px}.action-dialog textarea{width:100%;min-height:110px;resize:vertical;padding:10px 11px;border:1px solid #d7dfd8;border-radius:7px;font:inherit;font-size:14px;color:var(--ink)}
.action-dialog textarea:focus{border-color:#93bca0;box-shadow:0 0 0 3px rgba(169,203,177,.22);outline:none}
.dialog-success{margin-top:18px}.dialog-success .btn{margin-top:8px}
table{width:100%;border-collapse:collapse;font-size:14px}th,td{text-align:left;padding:10px 8px;border-bottom:1px solid var(--line);vertical-align:middle}th{color:var(--mute);font-weight:700;font-size:12px;white-space:nowrap}tbody tr:hover{background:#f8faf7}.scroll{overflow-x:auto}
@keyframes arrive{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}
@media (max-width:640px){.top{padding:14px 14px 0}.top-head{gap:8px;padding-bottom:10px}.top h1{font-size:23px}.top p{margin-bottom:0;font-size:12px}.top-actions{gap:6px}.top-action{width:40px;min-height:40px;padding:8px}.top-action span{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}.roles{margin-right:-14px;padding-right:14px}.roles button{padding:9px 11px;font-size:12px}.page{padding:20px 14px 36px}.page h2{font-size:23px}.grid{grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:9px}.kpi{padding:11px}.kpi b{font-size:22px}.card{padding:13px}.two{gap:8px}.row{gap:8px}}

@media (max-width:640px){.impact-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.impact-kpi{min-height:118px}.impact-kpi b{font-size:24px}.impact-card{padding:15px}}
@media (max-width:380px){.top-action{width:36px;min-height:36px;padding:6px}.top-actions{gap:4px}.top-head{gap:6px}.top h1{font-size:21px}}
@media (max-width:640px){.client-page{padding-inline:14px}.offer-grid{grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr));gap:12px}.client-intro{align-items:flex-start;padding:18px;border-radius:15px}.client-intro h2{font-size:24px}.client-demo-pill{padding:7px 9px;font-size:11px}.client-search-panel{padding:13px}.client-results-heading{align-items:flex-start}.client-results-title{gap:7px}.client-results-heading .client-offers-heading{font-size:19px}.client-clear-filters{flex:0 0 auto;padding:7px 9px}.client-history-order{grid-template-columns:minmax(0,1fr);gap:8px}.client-history-status{justify-self:start}}
@media (max-width:640px){.demo-notice,.storage-warning{margin-inline:14px}.client-price-filters{max-width:none}}
@media (max-width:520px){.basket-content{grid-template-columns:minmax(0,1fr) auto;gap:6px 10px}.basket-content>.mute:last-child{grid-column:2}}
@media (max-width:640px){.client-search-row{grid-template-columns:minmax(0,1fr) auto;gap:8px}.client-search-field{height:54px;padding:0 12px;gap:8px}.client-search-field input{font-size:14px}.client-location-controls{gap:6px}.client-location{width:54px;height:54px;justify-content:center;padding:0;overflow:hidden}.client-location select{position:absolute;width:54px;height:54px;opacity:0;cursor:pointer}.client-location svg{flex:0 0 23px}.location-gps{width:54px;height:54px;padding:0}.location-gps span{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}.client-categories{margin-bottom:18px}.category-button{min-height:44px;padding:7px 13px;font-size:13px}.partner-list{gap:10px}.partner{flex-basis:94px}.partner-logo{width:68px;height:68px}.partner-name{max-width:92px}.client-offers-heading{font-size:20px}}
@media (max-width:380px){.client-search-field{gap:6px}.client-search-field input{font-size:13px}.client-metrics{gap:8px}}
@media (max-width:380px){.two{grid-template-columns:1fr}.roles button{padding-inline:9px}.new{font-size:18px}.client-intro{padding:15px}.client-intro h2{font-size:21px}}
@media (max-width:520px){.surplus-row{grid-template-columns:1fr auto;gap:5px 10px}.surplus-track{grid-column:1 / -1;grid-row:2}}
.merchant-page{max-width:1320px}
.merchant-dashboard-heading{display:grid;grid-template-columns:minmax(0,1fr) minmax(230px,300px);align-items:end;gap:24px;margin-bottom:18px}
.merchant-dashboard-heading h2{margin:0;color:var(--green-dark);font-family:Georgia,"Times New Roman",serif;font-size:30px}
.merchant-dashboard-heading .mute{margin:6px 0 0}
.merchant-store-controls{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 10px;align-items:end}
.merchant-store-controls label{grid-column:1 / -1;margin:0;color:var(--mute);font-size:12px;font-weight:700}
.merchant-store-controls select{min-width:0;margin:0}
.merchant-store-controls .btn{white-space:nowrap}
.merchant-dashboard-kpis{grid-template-columns:repeat(4,minmax(0,1fr));margin-bottom:18px}
.merchant-dashboard-kpis .kpi{min-height:110px}
.merchant-dashboard-kpis .kpi small{display:block;margin-top:5px;color:var(--mute);font-size:11px}
.merchant-sales-card h3,.merchant-offers-section h3{margin:0;color:var(--green-dark);font-size:18px}
.merchant-sales-card .mute,.merchant-section-heading .mute{margin:4px 0 0;font-size:13px}
.merchant-sales-card .pill{flex:0 0 auto}
.merchant-sales-bars{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));align-items:end;gap:12px;height:155px;margin-top:18px;padding:12px 4px 0;border-top:1px solid var(--line)}
.merchant-sales-day{display:flex;min-width:0;height:100%;flex-direction:column;align-items:center;justify-content:flex-end;gap:6px}
.merchant-sales-day span{color:var(--mute);font-size:11px;white-space:nowrap}
.merchant-sales-day i{display:block;width:min(100%,34px);min-height:3px;border-radius:6px 6px 2px 2px;background:linear-gradient(180deg,#9dbd8f,var(--sage));transition:height .25s}
.merchant-sales-day small{color:var(--mute);font-size:11px;text-transform:capitalize}
.merchant-chart-empty{margin:14px 0 0;padding:13px;border:1px dashed #d9d4c9;border-radius:9px;background:#fcfaf5;color:var(--mute);font-size:13px}
.merchant-profile-card details>summary{display:flex;align-items:center;justify-content:space-between;gap:12px;color:var(--green-dark);font-weight:750;cursor:pointer;list-style:none}
.merchant-profile-card details>summary::-webkit-details-marker{display:none}
.merchant-profile-card details>summary::after{content:"＋";color:var(--terracotta);font-size:20px}
.merchant-profile-card details[open]>summary::after{content:"−"}
.merchant-profile-card details>summary small{margin-left:auto;color:var(--mute);font-size:12px;font-weight:500;text-align:right}
.merchant-profile-form,.merchant-offer-form{margin-top:16px}
.merchant-form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.merchant-form-grid>div{min-width:0}
.merchant-form-hint{align-self:end;margin:0 0 8px}
.merchant-demo-caption{margin-bottom:0}
.merchant-photo-preview{display:block;width:min(100%,320px);max-height:210px;margin:10px 0;object-fit:cover;border:1px solid var(--line);border-radius:10px}
.merchant-offer-form h3{margin:0;color:var(--green-dark);font-size:19px}
.merchant-offer-form .row{align-items:flex-start}
.merchant-offer-form form{margin-top:12px}
.merchant-section-heading{align-items:flex-start;margin-bottom:14px}
.merchant-offer-list{display:grid;gap:12px}
.merchant-offer-card{min-width:0;padding:14px;border:1px solid var(--line);border-radius:12px;background:linear-gradient(125deg,#fff 0%,#fcfbf7 100%)}
.merchant-offer-main{display:grid;grid-template-columns:92px minmax(0,1fr);gap:14px;align-items:center}
.merchant-offer-main>img{width:92px;height:76px;object-fit:cover;border-radius:9px;background:var(--beige)}
.merchant-offer-copy{min-width:0}
.merchant-offer-copy .row{align-items:flex-start}
.merchant-offer-copy h4{margin:0;color:var(--ink);font-size:16px}
.merchant-offer-copy .mute{margin:4px 0;font-size:12px}
.merchant-stock-summary{margin:3px 0 0;color:var(--green-dark);font-size:12px;font-weight:650}
.merchant-offer-actions{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;margin-top:12px}
.merchant-confirm-action{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:6px;padding:6px 8px;border:1px solid #e8c1a8;border-radius:9px;background:#fff9f5;color:#754534;font-size:12px}
.merchant-stock-editor{margin-top:12px;padding-top:10px;border-top:1px solid var(--line)}
.merchant-stock-editor>summary{color:var(--green-dark);font-size:13px;font-weight:700;cursor:pointer}
.merchant-stock-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:10px}
.merchant-stock-fields label{margin:0;font-size:12px}
.merchant-stock-fields input{margin-top:4px}
.merchant-order-actions{display:flex;flex-wrap:wrap;align-items:center;gap:5px;min-width:220px}
.merchant-order-actions .merchant-confirm-action{flex-basis:100%}
.merchant-reservations table{min-width:860px}
.merchant-reservations .row{margin-bottom:8px}
.merchant-activity-grid{margin-top:18px}
@media (max-width:900px){.merchant-dashboard-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:640px){.merchant-page{padding-inline:14px}.merchant-dashboard-heading{grid-template-columns:minmax(0,1fr);gap:14px}.merchant-dashboard-heading h2{font-size:25px}.merchant-store-controls{grid-template-columns:minmax(0,1fr)}.merchant-store-controls label{grid-column:auto}.merchant-dashboard-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}.merchant-sales-card>.row{align-items:flex-start;flex-direction:column}.merchant-sales-bars{gap:4px;height:140px;padding-inline:0}.merchant-sales-day span,.merchant-sales-day small{font-size:10px}.merchant-profile-card details>summary{align-items:flex-start;flex-wrap:wrap}.merchant-profile-card details>summary small{flex:1 0 100%;margin:0;text-align:left}.merchant-form-grid{grid-template-columns:minmax(0,1fr)}.merchant-offer-main{grid-template-columns:72px minmax(0,1fr);gap:10px}.merchant-offer-main>img{width:72px;height:66px}.merchant-offer-copy>.row{align-items:flex-start;flex-direction:column}.merchant-offer-actions{justify-content:flex-start}.merchant-confirm-action{justify-content:flex-start}.merchant-order-actions{min-width:200px}}
.admin-shell{display:grid;grid-template-columns:230px minmax(0,1fr);gap:20px;max-width:1480px;align-items:start}
.admin-sidebar{position:sticky;top:14px;padding:17px 12px;border:1px solid var(--line);border-radius:15px;background:linear-gradient(180deg,#fff 0%,#faf8f3 100%);box-shadow:0 8px 24px rgba(45,72,54,.06)}
.admin-sidebar-brand{display:flex;align-items:center;gap:10px;padding:4px 5px 16px;border-bottom:1px solid var(--line)}
.admin-brand-mark{display:grid;flex:0 0 38px;width:38px;height:38px;place-items:center;border-radius:12px;background:var(--sage-dark);color:#fff;font-family:Georgia,"Times New Roman",serif;font-size:21px;font-weight:700}
.admin-sidebar-brand b,.admin-sidebar-brand small{display:block}.admin-sidebar-brand b{color:var(--green-dark);font-size:14px}.admin-sidebar-brand small{color:var(--mute);font-size:10px}
.admin-sidebar nav{display:grid;gap:5px;margin-top:13px}
.admin-sidebar nav button{display:flex;align-items:center;gap:11px;width:100%;padding:10px 11px;border:0;border-radius:9px;background:transparent;color:var(--mute);font:inherit;font-size:13px;font-weight:650;text-align:left;cursor:pointer;transition:background .16s,color .16s}
.admin-sidebar nav button:hover{background:#f1f5ee;color:var(--green-dark)}
.admin-sidebar nav button.active{background:var(--sage-soft);color:var(--green-dark);font-weight:750}
.admin-sidebar nav button span{display:inline-grid;width:21px;height:21px;place-items:center;color:var(--terracotta);font-size:18px}
.admin-sidebar-note{margin:18px 4px 2px;padding:10px;border-radius:8px;background:#f8f2e8;color:var(--mute);font-size:11px;line-height:1.45}
.admin-workspace{min-width:0}
.admin-page-heading{display:flex;align-items:center;justify-content:space-between;gap:14px;margin:0 0 17px}
.admin-page-heading h2{margin:0;color:var(--green-dark);font-family:Georgia,"Times New Roman",serif;font-size:28px}
.admin-page-heading .merchant-eyebrow{margin-bottom:3px}
.admin-feedback{margin:0 0 12px}
.admin-stat-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:11px}
.admin-stat-grid .kpi{min-height:110px}
.admin-stat-grid .kpi small{display:block;margin-top:5px;color:var(--mute);font-size:10px;line-height:1.35}
.admin-chart-grid,.admin-lower-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.admin-chart-card h3,.admin-category-card h3,.admin-impact-summary h3,.admin-reports h3,.admin-client-detail h3{margin:0;color:var(--green-dark);font-size:16px}
.admin-chart-card>.mute,.admin-category-card>.mute,.admin-reports>.mute{margin:4px 0 8px;font-size:11px}
.admin-trend-chart{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));align-items:end;gap:6px;height:145px;margin-top:12px;padding:10px 2px 0;border-top:1px solid var(--line)}
.admin-trend-point{display:flex;min-width:0;height:100%;flex-direction:column;align-items:center;justify-content:flex-end;gap:5px}
.admin-trend-point span{color:var(--mute);font-size:9px;white-space:nowrap}
.admin-trend-point i{display:block;width:min(100%,26px);min-height:2px;border-radius:5px 5px 1px 1px;background:linear-gradient(180deg,#9dbd8f,var(--sage))}
.admin-trend-point small{color:var(--mute);font-size:10px;text-transform:capitalize}
.admin-chart-empty{margin:14px 0 0;padding:13px;border:1px dashed #d9d4c9;border-radius:9px;background:#fcfaf5;color:var(--mute);font-size:12px}
.admin-lower-grid{margin-top:12px}
.admin-category-list{display:grid;gap:14px;margin-top:16px}
.admin-category-row>div:first-child{display:flex;justify-content:space-between;gap:10px;color:var(--ink);font-size:12px}
.admin-category-row b{color:var(--terracotta)}
.admin-category-track{height:8px;margin-top:5px;overflow:hidden;border-radius:99px;background:#eceee7}
.admin-category-track i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#a8c99b,var(--sage))}
.admin-impact-stat{display:flex;justify-content:space-between;gap:10px;padding:11px 0;border-bottom:1px solid var(--line);font-size:12px}
.admin-impact-stat:last-child{border-bottom:0}
.admin-impact-stat b{color:var(--terracotta);text-align:right}
.admin-reports{margin-top:12px}
.admin-report-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid var(--line);font-size:12px}
.admin-report-row:last-child{border-bottom:0}
.admin-toolbar{display:grid;grid-template-columns:minmax(180px,1fr) minmax(220px,2fr) auto;align-items:end;gap:10px;margin-bottom:10px}
.admin-toolbar label{margin:0}
.admin-toolbar input,.admin-toolbar select{margin-top:4px}
.admin-data-note{margin:0 0 10px;padding:10px 12px;border:1px solid #e8dfce;border-radius:8px;background:#fbf8f0;color:var(--mute);font-size:11px;line-height:1.5}
.admin-table-card{margin-bottom:0}
.admin-table-card table{min-width:740px}
.admin-table-card td{font-size:12px}
.admin-cell-note{display:block;margin-top:3px;color:var(--mute);font-size:10px}
.admin-actions{display:flex;flex-wrap:wrap;align-items:center;gap:5px;min-width:155px}
.admin-confirm-offer{display:flex;flex-basis:100%;flex-wrap:wrap;align-items:center;gap:5px;padding:6px;border:1px solid #e8c1a8;border-radius:8px;background:#fff9f5;color:#754534;font-size:10px}
.admin-order-filters{grid-template-columns:repeat(2,minmax(180px,1fr)) auto}
.admin-client-detail{margin-bottom:12px}
.admin-client-detail .row{align-items:flex-start}
.admin-client-detail .mute{margin:3px 0}
.admin-client-detail-stats{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
.admin-client-detail-stats span{padding:7px 10px;border-radius:8px;background:var(--sage-soft);color:var(--green-dark);font-size:11px;font-weight:650}
@media (max-width:1000px){.admin-shell{grid-template-columns:190px minmax(0,1fr);gap:13px}.admin-stat-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.admin-chart-grid,.admin-lower-grid{grid-template-columns:minmax(0,1fr)}}
@media (max-width:700px){.admin-shell{grid-template-columns:minmax(0,1fr);gap:12px;padding-inline:14px}.admin-sidebar{position:static;padding:11px}.admin-sidebar-brand{padding-bottom:10px}.admin-sidebar nav{display:flex;overflow-x:auto;margin-top:9px;padding-bottom:2px}.admin-sidebar nav button{flex:0 0 auto;width:auto;white-space:nowrap}.admin-sidebar-note{display:none}.admin-page-heading{align-items:flex-start;flex-direction:column;margin-bottom:12px}.admin-page-heading h2{font-size:24px}.admin-stat-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.admin-stat-grid .kpi{min-height:98px;padding:10px}.admin-stat-grid .kpi b{font-size:20px}.admin-chart-card,.admin-category-card,.admin-impact-summary{padding:13px}.admin-trend-chart{gap:2px}.admin-trend-point span,.admin-trend-point small{font-size:8px}.admin-toolbar,.admin-order-filters{grid-template-columns:minmax(0,1fr)}.admin-toolbar .pill{justify-self:start}.admin-report-row{align-items:flex-start}.admin-client-detail .row{flex-direction:column}.admin-actions{min-width:0}}
.top-auth-name{color:var(--green-dark);font-size:12px;font-weight:700}
.public-navigation{border-bottom:1px solid #e6eee5}
.space-navigation{gap:3px;padding-block:2px}
.space-navigation button{padding-block:7px;font-size:12px}
.auth-status{max-width:1440px;margin:8px auto;padding:9px 14px;border:1px solid #cfe3d0;border-radius:8px;background:#f2f7f0;color:var(--green-dark);font-size:13px}
.public-page{max-width:1040px}
.public-hero{margin-bottom:18px;padding:clamp(22px,5vw,48px);border:1px solid #e5ddcf;border-radius:20px;background:linear-gradient(125deg,#f2eadc 0%,#edf2e8 100%)}
.public-hero h2,.public-auth-intro h2{margin:0 0 10px;color:var(--green-dark);font-family:Georgia,"Times New Roman",serif;font-size:clamp(27px,4vw,39px)}
.public-hero>p:not(.merchant-eyebrow),.public-auth-intro>p:not(.merchant-eyebrow){max-width:700px;color:#626e62;font-size:15px;line-height:1.75}
.public-hero .btn{margin-top:8px}
.public-card-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}
.public-card{padding:20px}
.public-card h3,.public-step h3{margin:9px 0 5px;color:var(--green-dark);font-size:18px}
.public-card p,.public-step p{margin:0;color:var(--mute);font-size:13px;line-height:1.65}
.public-icon{display:grid;width:44px;height:44px;place-items:center;border-radius:14px;background:var(--sage-soft);color:var(--green-dark);font-size:24px}
.public-disclaimer{margin:12px 0;color:var(--mute);font-size:12px}
.public-steps{display:grid;gap:10px}
.public-step{display:flex;align-items:flex-start;gap:16px;padding:18px;margin:0}
.public-step>span{display:grid;flex:0 0 42px;width:42px;height:42px;place-items:center;border-radius:50%;background:var(--terracotta-soft);color:var(--terracotta);font-weight:800}
.public-step h3{margin:0 0 5px}
.public-cta{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:16px;padding:16px 19px;border-radius:12px;background:#edf2e8}
.public-cta p{margin:0;color:var(--green-dark);font-weight:700}
.public-faq{display:grid;gap:9px}
.public-faq-item{padding:15px 17px;border:1px solid var(--line);border-radius:11px;background:rgba(255,255,255,.9)}
.public-faq-item summary{color:var(--green-dark);font-weight:750;cursor:pointer}
.public-faq-item p{margin:10px 0 0;color:var(--mute);font-size:13px;line-height:1.65}
.public-auth-page{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);align-items:start;gap:18px}
.public-auth-intro{padding:24px 12px}
.public-security-note{margin-top:18px;padding:12px 14px;border:1px solid #e7c8b6;border-radius:10px;background:#fbf0e9;color:#804b35;font-size:12px;line-height:1.6}
.public-form-card{padding:clamp(18px,4vw,28px)}
.public-form-card form{max-width:620px;margin:0 auto}
.public-form-card form>.btn{margin-top:12px}
.public-role-choice{display:flex;flex-wrap:wrap;gap:12px 22px;margin:18px 0 8px;padding:12px 14px;border:1px solid var(--line);border-radius:10px}
.public-role-choice legend{padding:0 6px;color:var(--green-dark);font-size:13px;font-weight:750}
.public-role-choice label{display:inline-flex;align-items:center;gap:8px;margin:0;color:var(--ink);cursor:pointer}
.public-role-choice input{width:17px;height:17px;margin:0;accent-color:var(--sage)}
.public-submit{width:100%;margin-top:12px}
.public-auth-switch{margin:16px 0 0;text-align:center;color:var(--mute);font-size:13px}
.public-inline-link{padding:0;border:0;background:none;color:var(--terracotta);font:inherit;font-weight:750;text-decoration:underline;cursor:pointer}
.public-inline-link:focus-visible,.site-footer button:focus-visible{outline:3px solid #a8c9d8;outline-offset:3px}
.site-footer{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-top:24px;padding:16px max(20px,calc((100vw - 1120px)/2));border-top:1px solid var(--line);background:rgba(255,255,255,.55);color:var(--mute);font-size:12px}
.site-footer nav{display:flex;flex-wrap:wrap;gap:6px 13px}
.site-footer button{padding:3px;border:0;background:none;color:var(--green-dark);font:inherit;cursor:pointer}
.site-footer button:hover{color:var(--terracotta);text-decoration:underline}
@media (max-width:700px){.public-card-grid{grid-template-columns:minmax(0,1fr)}.public-auth-page{grid-template-columns:minmax(0,1fr);gap:8px}.public-auth-intro{padding:6px 2px}.public-auth-intro h2{font-size:28px}.site-footer{align-items:flex-start;flex-direction:column;padding:15px 18px}.site-footer nav{gap:5px 11px}}
@media (max-width:640px){.top-auth-name{display:none}.public-hero{padding:22px 18px;border-radius:15px}.public-hero h2{font-size:26px}.public-hero>p:not(.merchant-eyebrow){font-size:13px}.public-step{gap:11px;padding:14px}.public-cta{align-items:flex-start;flex-direction:column}.public-role-choice{gap:10px 15px}.auth-status{margin-inline:14px}}
.eco-section{margin:22px 0}
.eco-section-heading{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;margin:0 0 12px}
.eco-section-heading h2,.eco-section-heading h3,.eco-offer-alerts h3,.eco-recommendations h3{margin:0;color:var(--green-dark);font-family:Georgia,"Times New Roman",serif;font-size:23px}
.eco-section-heading .client-eyebrow,.eco-offer-alerts .client-eyebrow,.eco-recommendations .client-eyebrow{margin-bottom:3px}
.eco-kpis{grid-template-columns:repeat(4,minmax(0,1fr));margin-bottom:8px}
.eco-kpis .kpi{min-height:94px}
.eco-kpis .kpi b{font-size:22px}
.eco-assumption,.eco-disclaimer{margin:8px 0 12px;color:var(--mute);font-size:11px;line-height:1.55}
.eco-chart-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.eco-chart-card{min-width:0;padding:17px}
.eco-chart-card h3{margin:0;color:var(--green-dark);font-size:16px}
.eco-chart-card>.mute{margin:4px 0 11px;font-size:11px}
.eco-bars{display:grid;gap:13px;margin-top:15px}
.eco-bar-row{display:grid;grid-template-columns:minmax(90px,1.1fr) minmax(50px,2fr) auto;align-items:center;gap:8px;color:var(--ink);font-size:11px}
.eco-bar-row>span{overflow-wrap:anywhere}
.eco-bar-row>div{height:10px;overflow:hidden;border-radius:999px;background:#edf1eb}
.eco-bar-row i{display:block;height:100%;min-width:2px;border-radius:inherit;background:linear-gradient(90deg,#a8c99b,var(--sage));transition:width .45s ease-out}
.savings-bars .eco-bar-row i{background:linear-gradient(90deg,#e7c6b3,var(--terracotta))}
.eco-bar-row>b{color:var(--green-dark);white-space:nowrap}
.eco-trend-card{grid-column:1 / -1}
.eco-trend{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));align-items:end;gap:7px;height:150px;margin-top:16px;padding:9px 3px 0;border-top:1px solid var(--line)}
.eco-trend-day{display:flex;min-width:0;height:100%;flex-direction:column;align-items:center;justify-content:flex-end;gap:5px}
.eco-trend-day>b{color:var(--mute);font-size:10px}
.eco-trend-day>i{display:block;width:min(100%,30px);min-height:2px;border-radius:5px 5px 1px 1px;background:linear-gradient(180deg,#9dbd8f,var(--sage));animation:eco-rise .5s ease-out both}
.eco-trend-day>small{color:var(--mute);font-size:10px;text-transform:capitalize}
.eco-empty{margin:12px 0 0;padding:12px;border:1px dashed #d9d4c9;border-radius:9px;background:#fcfaf5;color:var(--mute);font-size:12px}
.eco-offer-alerts,.eco-recommendations{padding:18px 20px}
.eco-offer-alerts .row{align-items:flex-end}
.eco-personal-tip{margin:8px 0;color:var(--terracotta);font-size:12px;font-weight:650}
.eco-offer-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin-top:13px}
.eco-offer-card{display:flex;min-width:0;flex-direction:column;align-items:flex-start;gap:6px;padding:12px;border:1px solid var(--line);border-radius:11px;background:linear-gradient(145deg,#fff,#fbf8f2);animation:arrive .3s ease-out both}
.eco-offer-card>b{color:var(--green-dark);font-size:13px;line-height:1.35}
.eco-offer-card>small{color:var(--mute);font-size:10px}
.eco-offer-card>span:last-child{color:var(--terracotta);font-size:14px;font-weight:800}
.eco-offer-alerts>.btn{margin-top:5px}
.eco-recommendations>.mute{margin:6px 0 10px;font-size:11px}
.eco-people-control{display:flex;align-items:center;gap:8px;margin:0;color:var(--green-dark);font-size:12px}
.eco-people-control input{width:75px;padding:7px 8px}
.eco-recommendation-list{display:grid;gap:7px;margin:12px 0 0;padding:0;list-style:none}
.eco-recommendation-list li{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--line);border-radius:9px;background:#fff}
.eco-recommendation-list li>span{min-width:0}
.eco-recommendation-list b,.eco-recommendation-list small{display:block}
.eco-recommendation-list b{color:var(--ink);font-size:12px}
.eco-recommendation-list small{margin-top:3px;color:var(--mute);font-size:10px}
.eco-recommendation-list strong{flex:0 0 auto;color:var(--terracotta);font-size:12px;text-align:right}
.eco-recipe-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin-top:12px}
.eco-recipe-card{padding:12px;border:1px solid #dfe7d9;border-radius:10px;background:#f8faf5}
.eco-recipe-card>b,.eco-recipe-card>small{display:block}
.eco-recipe-card>b{color:var(--green-dark);font-size:13px}
.eco-recipe-card>small{margin-top:5px;color:var(--terracotta);font-size:10px}
.eco-recipe-card p{margin:7px 0 0;color:var(--mute);font-size:11px;line-height:1.5}
@keyframes eco-rise{from{transform:scaleY(.5);transform-origin:bottom}to{transform:scaleY(1);transform-origin:bottom}}
@media (max-width:900px){.eco-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}.eco-offer-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:640px){.eco-section-heading{align-items:flex-start;flex-direction:column}.eco-section-heading h2,.eco-section-heading h3,.eco-offer-alerts h3,.eco-recommendations h3{font-size:20px}.eco-kpis{gap:8px}.eco-kpis .kpi{min-height:84px;padding:10px}.eco-kpis .kpi b{font-size:19px}.eco-chart-grid{grid-template-columns:minmax(0,1fr)}.eco-trend-card{grid-column:auto}.eco-offer-alerts,.eco-recommendations{padding:14px}.eco-offer-alerts .row{align-items:flex-start;flex-direction:column}.eco-offer-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.eco-recipe-grid{grid-template-columns:minmax(0,1fr)}.eco-bar-row{grid-template-columns:minmax(85px,1fr) minmax(45px,1.2fr) auto;gap:6px;font-size:10px}.eco-recommendation-list li{align-items:flex-start}.eco-recommendation-list strong{max-width:100px}}
@media (prefers-reduced-motion:reduce){.page{animation:none}.btn,.chip,.roles button,.bars i{transition:none}}
.app{--sage:#627d66;--sage-dark:#3f5b46;--sage-soft:#e8efe5;--terracotta:#b86f53;--terracotta-soft:#f5e8df;--beige:#eee5d7;--cream:#fbf8f1;--ink:#28362d;--mute:#6d766e;--line:#e6e1d6;background:radial-gradient(ellipse at 2% 20%,rgba(226,237,222,.62),transparent 34rem),radial-gradient(ellipse at 98% 30%,rgba(245,232,223,.46),transparent 34rem),var(--cream);font-family:Inter,"Avenir Next",Avenir,"Segoe UI",sans-serif;line-height:1.55}
.top{z-index:10;padding:10px clamp(16px,4vw,48px) 7px;border-color:#e3e7dd;background:rgba(251,250,246,.94);box-shadow:0 6px 24px rgba(49,67,51,.06);backdrop-filter:blur(14px)}
.top-head{max-width:1440px;margin:0 auto;padding-bottom:8px}
.top h1{font-family:Georgia,"Times New Roman",serif;font-size:28px;letter-spacing:-.4px}
.top-brand>p:not(.top-slogan){margin:4px 0 0 24px;color:var(--mute);font-size:12px}
.top .top-slogan{margin:2px 0 0 24px;color:var(--green-dark);font-size:12px}
.top-actions{gap:9px}
.top-action{min-height:42px;padding:9px 16px;border-color:#dfe4da;border-radius:12px;background:#fff;color:var(--green-dark);box-shadow:0 2px 7px rgba(53,76,57,.04);transition:transform .2s,box-shadow .2s,background .2s}
.top-action:hover{transform:translateY(-2px);border-color:#b9cbb7;background:#f5f8f2;box-shadow:0 7px 16px rgba(53,76,57,.1)}
.top-action.primary{border-color:var(--sage-dark);background:var(--sage-dark);color:#fff}
.top-action.primary:hover{background:#344e3a}
.roles{max-width:1440px;margin-inline:auto;gap:7px;scrollbar-width:none}
.roles::-webkit-scrollbar{display:none}
.roles button{margin:3px 0;padding:9px 14px;border:0;border-radius:999px;color:#66736a;font-weight:650;transition:background .2s,color .2s,transform .2s}
.roles button:hover{background:#f0f3eb;color:var(--green-dark);transform:translateY(-1px)}
.roles button.on{border:0;border-radius:999px;background:var(--sage-soft);color:var(--green-dark);font-weight:750}
.public-navigation{padding-bottom:5px;border-bottom:1px solid #e8e7df}
.space-navigation{padding-top:4px}
.space-navigation button{font-size:12px}
.page{max-width:1200px;padding:34px 24px 58px}
.client-page{max-width:1500px;padding-inline:clamp(18px,4vw,58px)}
.client-intro{position:relative;isolation:isolate;min-height:226px;overflow:hidden;margin-bottom:22px;padding:clamp(28px,5vw,54px);border:1px solid #e1e4d8;border-radius:25px;background:radial-gradient(circle at 88% 50%,rgba(133,163,122,.24) 0 102px,transparent 104px),radial-gradient(circle at 88% 50%,rgba(255,255,255,.5) 0 145px,transparent 147px),linear-gradient(112deg,#f1e9d9 0%,#edf2e8 56%,#e4eee2 100%);box-shadow:0 14px 34px rgba(54,75,56,.07)}
.client-intro::after{position:absolute;z-index:-1;top:50%;right:7%;width:174px;height:174px;border:1px solid rgba(75,107,79,.16);border-radius:42% 58% 64% 36%;content:"";transform:translateY(-50%) rotate(-22deg)}
.client-intro-copy{position:relative;z-index:1;max-width:690px}
.client-intro h2{margin-bottom:10px;color:#344f3a;font-size:clamp(32px,4.2vw,48px);letter-spacing:-1.1px}
.client-intro p:last-child{max-width:600px;color:#5e6b60;font-size:15px;line-height:1.7}
.client-eyebrow{font-size:10px;letter-spacing:1.6px}
.client-demo-pill{position:relative;z-index:1;padding:9px 13px;border-color:#d4dfd1;background:rgba(255,255,255,.78);box-shadow:0 4px 12px rgba(59,81,60,.06)}
.demo-notice{max-width:1440px;margin:13px auto;padding:10px 15px;border-color:#dce4d6;border-radius:12px;background:#f3f5ec;color:#53634f;line-height:1.5}
.auth-status,.storage-warning{max-width:1440px;border-radius:12px}
.client-search-panel{margin-bottom:22px;padding:20px;border-color:#e7e3da;border-radius:20px;background:rgba(255,255,255,.86);box-shadow:0 9px 26px rgba(51,66,51,.055)}
.client-search-field,.client-location{height:56px;border-color:#e1e6de;border-radius:13px;box-shadow:none}
.client-search-field:focus-within{border-color:#91aa8d;box-shadow:0 0 0 4px rgba(119,151,117,.12)}
.location-gps{height:56px;border-color:#e1e6de;border-radius:13px;box-shadow:none}
.location-gps:hover,.location-gps.active{border-color:#a9bea5;background:#f0f5ed}
.client-price-filters input{border-radius:11px}
.client-results-heading{margin-top:8px}
.client-offers-heading{color:#344f3a;font-size:23px}
.category-button{min-height:45px;padding:8px 15px;border-color:#e8e7df;border-radius:13px;box-shadow:none;transition:transform .2s,background .2s,border-color .2s,box-shadow .2s}
.category-button:hover{transform:translateY(-2px);border-color:#cad8c6;box-shadow:0 6px 14px rgba(54,75,56,.08)}
.category-button.active{background:var(--sage-dark);box-shadow:0 5px 13px rgba(63,91,70,.18)}
.offer-grid{gap:20px}
.offer-card{border:1px solid #e8e3d9;border-radius:20px;background:#fff;box-shadow:0 8px 22px rgba(47,64,49,.07);transition:transform .25s ease,box-shadow .25s ease,border-color .25s ease}
.offer-card:hover{transform:translateY(-5px);border-color:#d8e2d3;box-shadow:0 18px 34px rgba(47,64,49,.14)}
.offer-photo{aspect-ratio:16/10;background:#e8efe5}
.offer-photo img{transition:transform .55s cubic-bezier(.2,.7,.2,1)}
.offer-card:hover .offer-photo img{transform:scale(1.055)}
.offer-content{padding:18px}
.offer-content h3{margin-top:8px;color:#314b37;font-size:18px;letter-spacing:-.2px}
.offer-bottom{padding-top:16px}
.offer-content .btn.offer-view{min-height:40px;padding-inline:16px;border-radius:11px;background:var(--sage-dark);color:#fff}
.offer-content .btn.offer-view:hover{background:#304a36;box-shadow:0 7px 16px rgba(63,91,70,.2)}
.offer-discount{border:1px solid rgba(255,255,255,.72);box-shadow:0 4px 12px rgba(38,43,35,.12)}
.card{margin-bottom:15px;padding:21px;border-color:#e8e4da;border-radius:17px;background:rgba(255,255,255,.9);box-shadow:0 7px 22px rgba(49,64,49,.055)}
.page h2,.page h3{color:#344f3a}
.btn{min-height:40px;padding:10px 17px;border-radius:11px;background:var(--sage-dark);box-shadow:0 3px 8px rgba(63,91,70,.1);transition:transform .2s,box-shadow .2s,background .2s}
.btn:hover{transform:translateY(-2px);background:#304a36;box-shadow:0 8px 18px rgba(63,91,70,.19)}
.btn.alt{background:var(--terracotta)}
.btn.alt:hover{background:#9e583f;box-shadow:0 8px 18px rgba(158,88,63,.18)}
.btn.ghost{border-color:#d5dfd1;background:#fff;color:var(--green-dark)}
.btn.ghost:hover{border-color:#b4c8b0;background:#f3f6f0}
.btn.bad{background:#a84e48}
.btn.sm{min-height:34px;padding:7px 12px;border-radius:9px}
.chip{border-color:#e6e2d9;border-radius:11px;background:#fff;transition:transform .2s,background .2s,border-color .2s}
.chip:hover{transform:translateY(-1px)}
.chip.on{background:var(--sage-dark);border-color:var(--sage-dark);box-shadow:0 4px 10px rgba(63,91,70,.14)}
.pill{padding:5px 11px;border:1px solid #e5e3d9;background:#f3f0e8;color:#526052;font-size:11px}
.pill.g{border-color:#d7e4d2;background:#edf4e9;color:#3f6245}
.pill.r{border-color:#edd9d1;background:#fbefea;color:#9e4f3d}
label{color:#53634f;font-size:12px;font-weight:700}
input,select,textarea{border-color:#dedfd6;border-radius:11px;background:#fff;box-shadow:0 1px 2px rgba(39,53,40,.025);transition:border-color .18s,box-shadow .18s}
input:focus,select:focus,textarea:focus{border-color:#91aa8d;box-shadow:0 0 0 4px rgba(119,151,117,.13)}
input[type="checkbox"],input[type="radio"]{accent-color:var(--sage-dark)}
.ok,.reservation-error,.storage-warning{border-radius:12px}
.contribution-card{border-radius:18px;background:linear-gradient(125deg,#f3f7ef,#fff);box-shadow:0 8px 22px rgba(49,64,49,.05)}
.client-notifications{border-radius:18px;background:linear-gradient(125deg,#fffaf4,#f2f6ee)}
.client-notification{border-color:#e8e7de;border-radius:12px;transition:transform .18s,box-shadow .18s}
.client-notification:hover{transform:translateX(3px);box-shadow:0 5px 13px rgba(49,64,49,.06)}
.eco-section{padding:4px 0}
.eco-section-heading h2{font-size:clamp(25px,3vw,34px);letter-spacing:-.5px}
.eco-chart-card,.eco-offer-alerts,.eco-recommendations{border-radius:18px}
.eco-offer-card,.eco-recipe-card{border-radius:13px;transition:transform .2s,box-shadow .2s,border-color .2s}
.eco-offer-card:hover,.eco-recipe-card:hover{transform:translateY(-3px);border-color:#d5e0d1;box-shadow:0 9px 18px rgba(49,64,49,.08)}
.merchant-page{max-width:1440px}
.merchant-dashboard-heading{padding:25px 27px;border:1px solid #e2e7dc;border-radius:20px;background:linear-gradient(115deg,#edf3e9,#f7f0e5);box-shadow:0 8px 22px rgba(49,64,49,.045)}
.merchant-dashboard-heading h2{color:#344f3a;font-size:clamp(27px,3vw,36px);letter-spacing:-.5px}
.merchant-dashboard-kpis .kpi,.eco-kpis .kpi{border:1px solid #e8e5db;border-left:4px solid #93ad8b;border-radius:15px;background:linear-gradient(145deg,#fff,#f8f8f2);box-shadow:0 5px 14px rgba(49,64,49,.04);transition:transform .2s,box-shadow .2s}
.merchant-dashboard-kpis .kpi:hover,.eco-kpis .kpi:hover{transform:translateY(-2px);box-shadow:0 9px 18px rgba(49,64,49,.08)}
.merchant-sales-card,.merchant-offers-section,.merchant-profile-card,.merchant-reservations,.merchant-offer-form{border-radius:17px}
.merchant-sales-card h3,.merchant-offers-section h3{font-size:19px}
.merchant-offer-card{border-color:#e8e4da;border-radius:15px;background:linear-gradient(145deg,#fff,#fbfaf6);transition:transform .2s,box-shadow .2s}
.merchant-offer-card:hover{transform:translateY(-2px);box-shadow:0 9px 18px rgba(49,64,49,.08)}
.admin-shell{gap:23px}
.admin-sidebar{top:18px;padding:17px 13px;border-color:#e7e5dc;border-radius:18px;background:rgba(255,255,255,.93);box-shadow:0 10px 25px rgba(49,64,49,.06)}
.admin-sidebar nav button{min-height:42px;border-radius:11px;transition:background .18s,color .18s,transform .18s}
.admin-sidebar nav button:hover{transform:translateX(2px);background:#f0f4ed}
.admin-sidebar nav button.active{background:#e8efe5;color:#36543c}
.admin-page-heading{padding:8px 0 15px;border-bottom:1px solid #e6e4da}
.admin-page-heading h2{font-size:clamp(26px,3vw,34px);letter-spacing:-.4px}
.admin-stat-grid .kpi{border:1px solid #e8e5db;border-left:4px solid #93ad8b;border-radius:15px;box-shadow:0 5px 15px rgba(49,64,49,.045)}
.admin-chart-card,.admin-category-card,.admin-impact-summary,.admin-reports,.admin-table-card,.admin-client-detail{border-radius:16px}
.admin-trend-point i,.admin-category-track i{background:linear-gradient(180deg,#9cb894,var(--sage-dark))}
.admin-table-card table,.merchant-reservations table,.card.scroll table{border-collapse:separate;border-spacing:0}
.admin-table-card th,.merchant-reservations th,.card.scroll th{padding:12px 10px;background:#f3f5ee;color:#52634f;font-size:11px;letter-spacing:.35px;text-transform:uppercase}
.admin-table-card th:first-child,.merchant-reservations th:first-child,.card.scroll th:first-child{border-top-left-radius:9px}
.admin-table-card th:last-child,.merchant-reservations th:last-child,.card.scroll th:last-child{border-top-right-radius:9px}
.admin-table-card td,.merchant-reservations td,.card.scroll td{padding:12px 10px;border-bottom-color:#eeece5}
.admin-table-card tbody tr:nth-child(even),.merchant-reservations tbody tr:nth-child(even),.card.scroll tbody tr:nth-child(even){background:#fcfbf7}
.admin-table-card tbody tr:hover,.merchant-reservations tbody tr:hover,.card.scroll tbody tr:hover{background:#f4f7f1}
.admin-toolbar,.admin-order-filters,.admin-data-note{border-radius:14px}
.admin-data-note{background:#f8f5ed}
.site-footer{margin-top:20px;border-color:#e4e3da;background:rgba(255,255,255,.65)}
.top-action:focus-visible,.roles button:focus-visible,.btn:focus-visible,.chip:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid rgba(103,139,106,.55);outline-offset:3px}
@media (max-width:1000px){.page{padding-inline:22px}.admin-shell{gap:16px}.admin-sidebar{padding-inline:10px}}
@media (max-width:700px){.top{padding:10px 16px 6px}.top-head{gap:10px}.top h1{font-size:25px}.top-action{min-height:38px;padding:8px 11px;border-radius:10px}.roles{gap:4px}.roles button{padding:8px 12px}.page{padding:24px 18px 42px}.client-page{padding-inline:18px}.client-intro{min-height:196px;padding:27px 24px}.client-intro h2{font-size:clamp(28px,6vw,38px)}.client-intro::after{right:1%;width:130px;height:130px}.offer-grid{gap:14px}.card{padding:17px}.merchant-dashboard-heading{padding:20px}.admin-shell{padding-inline:18px}}
@media (max-width:640px){.top{padding:10px 13px 5px}.top-head{align-items:center;padding-bottom:7px}.top-brand>p:not(.top-slogan){font-size:11px}.top .top-slogan{display:none}.top h1{font-size:22px}.top-action{min-height:36px;padding:7px 9px;font-size:11px}.top-actions{gap:5px}.roles button{padding:7px 10px;font-size:11px}.page{padding:20px 14px 38px}.client-page{padding-inline:14px}.client-intro{min-height:175px;margin-bottom:16px;padding:22px 18px;border-radius:19px;background:radial-gradient(circle at 95% 85%,rgba(133,163,122,.2) 0 66px,transparent 68px),linear-gradient(112deg,#f1e9d9,#edf2e8)}.client-intro::after{right:-24px;width:105px;height:105px}.client-intro h2{max-width:100%;font-size:27px}.client-intro p:last-child{max-width:100%;font-size:13px}.client-demo-pill{align-self:flex-start;padding:7px 9px;font-size:10px}.client-search-panel{padding:13px;border-radius:16px}.offer-grid{grid-template-columns:repeat(auto-fill,minmax(min(100%,230px),1fr));gap:13px}.offer-card{border-radius:16px}.offer-content{padding:14px}.offer-content h3{font-size:16px}.admin-shell{padding-inline:14px}.admin-sidebar{border-radius:14px}.admin-sidebar nav button{min-height:38px}.merchant-dashboard-heading{padding:17px;border-radius:16px}.merchant-dashboard-kpis .kpi{min-height:94px}.eco-section-heading h2{font-size:25px}.eco-offer-grid{gap:8px}.eco-offer-card{padding:10px}.site-footer{margin-top:14px}}
@media (prefers-reduced-motion:reduce){.offer-card,.offer-photo img,.category-button,.btn,.top-action,.roles button,.admin-sidebar nav button,.client-notification,.eco-offer-card,.eco-recipe-card,.merchant-offer-card{transition:none!important;animation:none!important;transform:none!important}}
.top-brand-link{display:block;padding:0;border:0;background:transparent;text-align:left;cursor:pointer}
.top-brand-link:hover h1{color:#2e4934}
.public-top .top-head{display:grid;grid-template-columns:minmax(210px,auto) minmax(220px,1fr) auto;align-items:center;gap:clamp(16px,3vw,40px);max-width:1440px}
.public-top .top-brand>p:not(.top-slogan){margin-top:4px}
.public-top .top .top-slogan,.public-top .top-slogan{margin-top:2px}
.header-search{display:grid;grid-template-columns:26px minmax(0,1fr) auto;align-items:center;gap:9px;min-width:0;height:48px;padding:4px 5px 4px 15px;border:1px solid #e3e5dc;border-radius:14px;background:#fff;box-shadow:0 5px 18px rgba(44,61,45,.055)}
.header-search>span{color:var(--sage);font-size:27px;line-height:1}
.header-search input{width:100%;min-width:0;height:38px;padding:0;border:0;background:transparent;box-shadow:none;font-size:14px}
.header-search input:focus{border:0;outline:0;box-shadow:none}
.header-search button{height:38px;padding:0 15px;border:0;border-radius:10px;background:var(--sage-dark);color:#fff;font:inherit;font-size:12px;font-weight:750;cursor:pointer;transition:background .18s,transform .18s}
.header-search button:hover{transform:translateY(-1px);background:#304a36}
.public-navigation{max-width:1440px;padding-top:7px}
.workspace-top .top-head{display:grid;grid-template-columns:minmax(180px,auto) minmax(160px,1fr) auto;align-items:center;gap:clamp(12px,2vw,28px);max-width:1600px;min-height:62px;padding-bottom:0}
.workspace-top .top-brand-link h1{font-size:24px}
.workspace-header-caption{color:var(--mute);font-size:13px;font-weight:650}
.workspace-top .header-search{max-width:620px;justify-self:center;width:100%;height:44px}
.workspace-top .header-search button{height:34px}
.workspace-top .top-actions{gap:13px}
.workspace-header-icon{display:inline-flex;align-items:center;gap:7px;padding:8px 10px;border:0;border-radius:11px;background:transparent;color:var(--green-dark);font:inherit;font-size:12px;font-weight:700;cursor:pointer}
.workspace-header-icon:hover{background:#edf3e9}
.workspace-header-icon>span{font-size:19px}
.workspace-profile{display:flex;align-items:center;gap:9px;padding:5px 8px;border:1px solid #ecebe3;border-radius:13px;background:#fff;text-align:left;cursor:pointer}
.workspace-profile>span:nth-child(2){display:grid;gap:1px}
.workspace-profile b{color:var(--ink);font-size:12px}
.workspace-profile small{color:var(--mute);font-size:10px}
.workspace-profile i{color:var(--mute);font-style:normal}
.workspace-avatar{display:grid;flex:0 0 36px;width:36px;height:36px;place-items:center;border-radius:12px;background:linear-gradient(140deg,#dce9d7,#f3e7d9);color:var(--green-dark);font-size:15px;font-weight:800}
.workspace-logout-top{white-space:nowrap}
.workspace-layout{display:grid;grid-template-columns:248px minmax(0,1fr);gap:24px;align-items:start;max-width:1600px;margin:0 auto;padding:24px clamp(18px,3vw,42px) 40px}
.workspace-sidebar{position:sticky;top:18px;display:flex;min-height:calc(100vh - 150px);flex-direction:column;padding:17px 13px;border:1px solid #e7e7de;border-radius:19px;background:rgba(255,255,255,.92);box-shadow:0 10px 28px rgba(49,64,49,.055)}
.workspace-sidebar-heading{display:flex;align-items:center;gap:11px;padding:3px 6px 18px;border-bottom:1px solid #efeee8}
.workspace-sidebar-heading>div{display:grid;gap:2px}
.workspace-sidebar-heading b{color:#324a37;font-size:13px}
.workspace-sidebar-heading small{color:var(--mute);font-size:11px}
.workspace-sidebar nav{display:grid;gap:5px;margin-top:15px}
.workspace-sidebar nav button,.workspace-sidebar-bottom button{display:flex;align-items:center;gap:11px;width:100%;min-height:43px;padding:10px 11px;border:0;border-radius:11px;background:transparent;color:#667168;font:inherit;font-size:12px;font-weight:650;text-align:left;cursor:pointer;transition:background .18s,color .18s,transform .18s}
.workspace-sidebar nav button>span,.workspace-sidebar-bottom button>span{display:inline-grid;width:21px;height:21px;place-items:center;color:var(--terracotta);font-size:17px}
.workspace-sidebar nav button:hover,.workspace-sidebar-bottom button:hover{transform:translateX(2px);background:#f3f5ef;color:var(--green-dark)}
.workspace-sidebar nav button.active{background:#e8efe5;color:#36543c;font-weight:750}
.workspace-sidebar-bottom{margin-top:auto;padding-top:15px;border-top:1px solid #efeee8}
.workspace-sidebar-bottom p{margin:0 8px 7px;color:var(--mute);font-size:10px;line-height:1.55}
.workspace-sidebar-bottom button{color:#985a46}
.workspace-main{min-width:0}
.workspace-main>.page{width:100%;max-width:none;margin:0;padding:5px 2px 38px}
.workspace-admin-main{max-width:1600px;margin:0 auto;padding:18px clamp(12px,2vw,28px) 36px}
.workspace-admin-main .admin-shell{width:100%;max-width:none;margin:0;padding:8px 0 25px}
.workspace-footer{display:flex;justify-content:space-between;gap:12px;padding:15px clamp(18px,4vw,48px);border-top:1px solid #e8e5dc;background:rgba(255,255,255,.55);color:var(--mute);font-size:11px}
.public-main{min-height:40vh}
.public-home{max-width:1440px;margin:0 auto;padding:28px clamp(18px,4vw,58px) 54px}
.public-home-hero{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(360px,.95fr);align-items:center;gap:clamp(28px,5vw,76px);min-height:450px;margin:0 0 70px;padding:clamp(28px,5vw,64px);overflow:hidden;border:1px solid #e6e5d9;border-radius:30px;background:linear-gradient(115deg,#f2ecdf 0%,#edf2e8 65%,#e6eee3 100%);box-shadow:0 18px 45px rgba(50,67,48,.065)}
.public-home-copy{position:relative;z-index:1;max-width:610px}
.public-home-kicker,.public-eyebrow{display:block;margin:0 0 12px;color:var(--terracotta);font-size:10px;font-weight:850;letter-spacing:1.55px;text-transform:uppercase}
.public-home-copy h2{max-width:600px;margin:0;color:#304a36;font-family:"Avenir Next",Avenir,"Segoe UI",sans-serif;font-size:clamp(38px,5vw,66px);font-weight:750;letter-spacing:-2.2px;line-height:1.02}
.public-home-copy>p{max-width:540px;margin:18px 0 0;color:#616b60;font-size:15px;line-height:1.8}
.public-home-actions{display:flex;align-items:center;flex-wrap:wrap;gap:14px;margin-top:25px}
.public-home-actions .btn{min-height:48px;padding:12px 19px;border-radius:13px}
.public-home-actions .btn span,.public-signup-cta .btn span{margin-left:7px}
.public-home-secondary,.public-text-link{padding:8px 0;border:0;background:transparent;color:var(--green-dark);font:inherit;font-size:13px;font-weight:750;cursor:pointer}
.public-home-secondary:hover,.public-text-link:hover{color:var(--terracotta)}
.public-home-proof{display:flex;align-items:center;gap:9px;margin-top:23px;color:#637063;font-size:11px}
.public-home-proof>span:first-child{display:grid;width:27px;height:27px;place-items:center;border-radius:50%;background:#dfeadd;color:var(--green-dark);font-size:16px}
.public-home-visual{position:relative;min-height:345px;overflow:visible}
.public-home-visual::before{position:absolute;inset:17px -8px -15px 20px;border:1px solid rgba(77,102,76,.18);border-radius:48% 42% 15% 15%;content:"";transform:rotate(3deg)}
.public-home-visual>img{position:absolute;inset:0;width:100%;height:100%;border-radius:44% 42% 15% 15%;background:linear-gradient(135deg,#d6dfd0,#f0e2d3);object-fit:cover;box-shadow:0 24px 44px rgba(48,63,48,.19)}
.public-home-photo-label{position:absolute;right:-12px;bottom:20px;display:grid;gap:4px;max-width:250px;padding:14px 17px;border:1px solid rgba(255,255,255,.75);border-radius:14px;background:rgba(255,255,255,.93);box-shadow:0 9px 24px rgba(45,58,43,.12)}
.public-home-photo-label span{color:var(--mute);font-size:10px}
.public-home-photo-label b{color:var(--green-dark);font-size:12px}
.public-home-stamp{position:absolute;top:15px;left:-23px;display:grid;width:76px;height:76px;align-content:center;border:4px solid rgba(255,255,255,.88);border-radius:50%;background:var(--terracotta);color:#fff;font-size:9px;font-weight:800;line-height:1.25;text-align:center;transform:rotate(-12deg);box-shadow:0 7px 18px rgba(90,57,38,.19)}
.public-home-stamp b{font-size:9px}
.public-home-section{margin:0 0:70px}
.public-section-heading{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;margin-bottom:22px}
.public-section-heading h2,.public-how-intro h2,.public-impact-band h2,.public-signup-cta h2{margin:0;color:#344f3a;font-size:clamp(26px,3.3vw,38px);letter-spacing:-.9px;line-height:1.15}
.public-section-heading p:not(.public-eyebrow),.public-how-intro>p:not(.public-eyebrow),.public-impact-band>div:first-child>p:not(.public-eyebrow),.public-signup-cta>div>p:not(.public-eyebrow){margin:7px 0 0;color:var(--mute);font-size:13px;line-height:1.65}
.public-section-heading .public-eyebrow{margin-bottom:6px}
.public-text-link{white-space:nowrap}
.public-featured-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.public-featured-card{overflow:hidden;border:1px solid #e9e5db;border-radius:17px;background:#fff;box-shadow:0 6px 19px rgba(48,63,48,.055);transition:transform .23s,box-shadow .23s}
.public-featured-card:hover{transform:translateY(-4px);box-shadow:0 14px 27px rgba(48,63,48,.11)}
.public-featured-image{position:relative;display:block;width:100%;height:175px;padding:0;overflow:hidden;border:0;background:linear-gradient(135deg,#e1eadc,#f0e2d3);cursor:pointer}
.public-featured-image img{width:100%;height:100%;object-fit:cover;transition:transform .5s}
.public-featured-card:hover .public-featured-image img{transform:scale(1.05)}
.public-discount{position:absolute;top:11px;left:11px;padding:6px 9px;border-radius:8px;background:var(--terracotta);color:#fff;font-size:10px;font-weight:750}
.public-featured-copy{padding:14px}
.public-featured-copy>small{color:var(--mute);font-size:10px}
.public-featured-copy h3{min-height:40px;margin:5px 0 12px;color:#344f3a;font-size:14px;line-height:1.4}
.public-featured-price{display:flex;align-items:baseline;gap:8px}
.public-featured-price>b{color:var(--green-dark);font-size:18px}
.public-featured-price del{color:#9a9e96;font-size:11px}
.public-featured-price>span{margin-left:auto;color:var(--mute);font-size:9px}
.public-empty{color:var(--mute)}
.public-category-section{padding:30px;border:1px solid #e8e6dc;border-radius:22px;background:#f5f3eb}
.public-category-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.public-category-tile{display:grid;justify-items:start;gap:8px;min-height:145px;padding:18px;border:1px solid #e6e5da;border-radius:15px;background:#fff;color:var(--ink);text-align:left;cursor:pointer;transition:transform .2s,border-color .2s,box-shadow .2s}
.public-category-tile:hover{transform:translateY(-3px);border-color:#cddbc8;box-shadow:0 9px 19px rgba(48,63,48,.08)}
.public-category-tile>span{display:grid;width:39px;height:39px;place-items:center;border-radius:12px;background:#eff4eb;color:var(--green-dark);font-size:20px}
.public-category-tile>b{font-size:13px}
.public-category-tile>small{color:var(--mute);font-size:10px}
.public-category-tile i{color:var(--terracotta);font-style:normal}
.public-how-section{display:grid;grid-template-columns:minmax(230px,.8fr) minmax(0,1.2fr);gap:clamp(25px,6vw,90px);align-items:center;padding:16px 0}
.public-how-intro>p:not(.public-eyebrow){max-width:370px;margin:12px 0}
.public-how-steps{display:grid;gap:10px}
.public-how-step{display:grid;grid-template-columns:39px minmax(0,1fr) 22px;align-items:start;gap:14px;padding:16px 18px;border:1px solid #e8e6dd;border-radius:15px;background:rgba(255,255,255,.85)}
.public-how-step>span{display:grid;width:35px;height:35px;place-items:center;border-radius:50%;background:#f3e7de;color:var(--terracotta);font-size:11px;font-weight:850}
.public-how-step h3{margin:1px 0 4px;color:#344f3a;font-size:14px}
.public-how-step p{margin:0;color:var(--mute);font-size:11px;line-height:1.6}
.public-how-step>i{color:#92a88c;font-size:18px;font-style:normal}
.public-why-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.public-why-grid article{padding:22px;border:1px solid #e8e5da;border-radius:16px;background:#fff}
.public-why-grid article>span{display:grid;width:39px;height:39px;place-items:center;border-radius:12px;background:#eaf1e7;color:var(--sage-dark);font-size:19px}
.public-why-grid h3{margin:13px 0 6px;color:#344f3a;font-size:15px}
.public-why-grid p{margin:0;color:var(--mute);font-size:12px;line-height:1.65}
.public-impact-band{display:grid;grid-template-columns:minmax(240px,.95fr) minmax(0,1.05fr);gap:20px 40px;align-items:center;margin-bottom:34px;padding:clamp(22px,4vw,38px);border-radius:22px;background:linear-gradient(115deg,#405a46,#536f58);color:#fff}
.public-impact-band h2{color:#fff}
.public-impact-band .public-eyebrow{color:#e8c1ad}
.public-impact-band>div:first-child>p:not(.public-eyebrow){max-width:470px;color:#e3e9e0}
.public-impact-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.public-impact-stats>div{display:grid;gap:4px;padding:15px 12px;border:1px solid rgba(255,255,255,.16);border-radius:13px;background:rgba(255,255,255,.08)}
.public-impact-stats b{font-size:21px}
.public-impact-stats span{color:#e0e8df;font-size:10px}
.public-impact-band>small{grid-column:1/-1;color:#d4ded2;font-size:10px}
.public-signup-cta{display:flex;align-items:center;justify-content:space-between;gap:22px;padding:27px 30px;border:1px solid #eadfd1;border-radius:19px;background:linear-gradient(110deg,#f4eadc,#fbf8f1)}
.public-signup-cta h2{font-size:clamp(22px,3vw,31px)}
.public-signup-cta .btn{flex:0 0 auto;min-height:46px}
.site-footer{display:grid;grid-template-columns:minmax(220px,1fr) auto auto;align-items:center;gap:18px 28px;padding:25px clamp(18px,4vw,58px);border-top:1px solid #e6e3d9;background:#f8f6ef}
.public-footer-brand{display:grid;gap:3px}
.public-footer-brand b{color:var(--green-dark);font-family:Georgia,"Times New Roman",serif;font-size:18px}
.public-footer-brand span,.public-footer-social>span:first-child{color:var(--mute);font-size:10px}
.site-footer nav{display:flex;flex-wrap:wrap;gap:7px 13px}
.site-footer nav button{padding:5px 0;color:#59685a;font-size:11px;font-weight:650}
.site-footer nav button:hover{color:var(--terracotta)}
.public-footer-social{display:grid;gap:6px}
.public-social-chips{display:flex;gap:6px}
.public-social-chips i{padding:5px 8px;border:1px solid #e2e4da;border-radius:8px;background:#fff;color:#5a675b;font-size:9px;font-style:normal}
.site-footer>small{grid-column:1/-1;padding-top:12px;border-top:1px solid #e8e6de;color:#8a8f87;font-size:9px}
.demo-role-switcher{margin-top:20px;padding:14px;border:1px dashed #d9dfd4;border-radius:12px;background:#f7f8f3}
.demo-role-switcher>p{margin:0 0 9px;color:var(--green-dark);font-size:12px;font-weight:750}
.demo-role-switcher>div{display:flex;flex-wrap:wrap;gap:7px}
.demo-role-switcher button{padding:7px 10px;border:1px solid #dfe5da;border-radius:9px;background:#fff;color:#475c49;font:inherit;font-size:10px;font-weight:700;cursor:pointer}
.demo-role-switcher button:hover{border-color:#aabfa5;background:#f0f5ed}
.demo-role-switcher>small{display:block;margin-top:8px;color:var(--mute);font-size:9px}
.client-profile-details{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:14px 0}
.client-profile-details>div{display:grid;gap:4px;padding:12px;border:1px solid #e9e7dd;border-radius:11px;background:#faf9f5}
.client-profile-details small{color:var(--mute);font-size:10px}
.client-profile-details b{overflow-wrap:anywhere;color:var(--ink);font-size:12px}
.admin-settings-summary{display:grid;grid-template-columns:150px 1fr;gap:9px 16px;margin-top:17px;padding:16px;border-radius:12px;background:#f6f5ee}
.admin-settings-summary span{color:var(--mute);font-size:11px}
.admin-settings-summary b{color:var(--green-dark);font-size:11px}
@media (max-width:1050px){.workspace-layout{grid-template-columns:220px minmax(0,1fr);gap:16px}.public-home-hero{gap:28px}.public-featured-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:760px){.public-top .top-head,.workspace-top .top-head{grid-template-columns:minmax(0,1fr) auto;gap:10px 14px}.header-search{grid-column:1/-1;grid-row:2}.public-top .top-brand>p:not(.top-slogan),.public-top .top-slogan{display:none}.public-top .top-head{padding-bottom:10px}.workspace-top .top-head{padding-bottom:8px}.workspace-top .header-search{grid-column:1/-1;grid-row:2;max-width:none}.workspace-header-caption{display:none}.workspace-layout{grid-template-columns:minmax(0,1fr);gap:12px;padding:14px 14px 28px}.workspace-sidebar{position:static;min-height:0;padding:10px;border-radius:15px}.workspace-sidebar-heading{display:none}.workspace-sidebar nav{display:flex;overflow-x:auto;margin:0;padding-bottom:2px;scrollbar-width:thin}.workspace-sidebar nav button{flex:0 0 auto;width:auto;min-height:38px;white-space:nowrap}.workspace-sidebar-bottom{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:7px;padding-top:8px}.workspace-sidebar-bottom p{margin:0}.workspace-sidebar-bottom button{width:auto;min-height:34px;padding:7px 10px}.workspace-admin-main{padding:12px 8px 26px}.workspace-footer{flex-direction:column}.public-home{padding-top:18px}.public-home-hero{grid-template-columns:minmax(0,1fr);gap:30px;min-height:0;margin-bottom:50px;padding:34px 28px}.public-home-copy h2{max-width:620px;font-size:clamp(39px,8vw,60px)}.public-home-visual{width:min(100%,520px);min-height:330px;margin:0 auto}.public-home-section{margin-bottom:52px}.public-how-section{grid-template-columns:minmax(0,1fr);gap:20px}.public-impact-band{grid-template-columns:minmax(0,1fr)}.public-impact-band>small{grid-column:auto}.site-footer{grid-template-columns:1fr 1fr;align-items:start}.site-footer nav{grid-column:1/-1;grid-row:2}.public-footer-social{justify-self:end}}
@media (max-width:520px){.top{padding:9px 13px 4px}.public-top .top-head,.workspace-top .top-head{gap:8px}.top h1{font-size:22px}.top-actions{gap:5px}.top-action{min-height:36px;padding:7px 9px;font-size:11px}.public-top .top-actions .top-action{white-space:nowrap}.header-search{grid-template-columns:21px minmax(0,1fr) auto;height:43px;gap:5px;padding:3px 4px 3px 10px}.header-search input{height:34px;font-size:12px}.header-search button{height:34px;padding:0 9px;font-size:10px}.workspace-top .top-actions{gap:5px}.workspace-header-icon{padding:7px}.workspace-header-icon small{display:none}.workspace-profile{gap:5px;padding:3px}.workspace-profile>span:nth-child(2),.workspace-profile>i{display:none}.workspace-avatar{width:32px;height:32px;flex-basis:32px}.workspace-logout-top{font-size:10px}.roles{gap:2px}.roles button{padding:7px 9px;font-size:11px}.public-navigation{padding-top:3px}.public-home{padding:14px 14px 38px}.public-home-hero{gap:24px;margin-bottom:42px;padding:26px 20px;border-radius:21px}.public-home-copy h2{font-size:38px;letter-spacing:-1.3px}.public-home-copy>p{font-size:13px}.public-home-actions{align-items:flex-start;flex-direction:column;gap:7px;margin-top:19px}.public-home-visual{min-height:260px;width:calc(100% - 12px)}.public-home-photo-label{right:-8px;bottom:13px;max-width:205px;padding:11px 12px}.public-home-stamp{left:-15px;width:64px;height:64px;font-size:8px}.public-section-heading{align-items:flex-start;flex-direction:column;gap:7px}.public-section-heading h2,.public-how-intro h2,.public-impact-band h2,.public-signup-cta h2{font-size:27px}.public-featured-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.public-featured-image{height:132px}.public-featured-copy{padding:11px}.public-featured-copy h3{min-height:54px;font-size:12px}.public-featured-price{gap:5px}.public-featured-price>b{font-size:15px}.public-featured-price>span{font-size:8px}.public-category-section{padding:18px;border-radius:17px}.public-category-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.public-category-tile{min-height:128px;padding:13px}.public-why-grid{grid-template-columns:minmax(0,1fr);gap:9px}.public-why-grid article{padding:17px}.public-impact-band{gap:17px;padding:22px 18px;border-radius:17px}.public-impact-stats{gap:6px}.public-impact-stats>div{padding:11px 8px}.public-impact-stats b{font-size:17px}.public-impact-stats span{font-size:9px}.public-signup-cta{align-items:flex-start;flex-direction:column;padding:21px;border-radius:16px}.site-footer{grid-template-columns:minmax(0,1fr);gap:14px;padding:21px 17px}.site-footer nav{grid-column:auto;grid-row:auto}.public-footer-social{justify-self:start}.site-footer>small{grid-column:auto}.client-profile-details{grid-template-columns:minmax(0,1fr)}.admin-settings-summary{grid-template-columns:1fr;gap:4px}.admin-settings-summary b{margin-bottom:7px}}
@media (max-width:520px){.public-top .top-actions .top-action{width:auto;flex:0 0 auto;padding-inline:8px;font-size:10px}.public-top .top-brand-link h1{font-size:20px}.public-navigation{flex-wrap:wrap;overflow:visible;justify-content:flex-start}.public-navigation button{padding:6px 8px;font-size:10px}}
@media (prefers-reduced-motion:reduce){.public-featured-card,.public-category-tile,.workspace-sidebar nav button,.header-search button,.public-home-visual img{transition:none!important;animation:none!important;transform:none!important}}

.app{--sage:#365744;--sage-dark:#365744;--sage-soft:#F7F5EF;--terracotta:#C77E5B;--terracotta-soft:#F7F5EF;--beige:#F7F5EF;--green:#365744;--green-dark:#365744;--green-soft:#F7F5EF;--pink:#F7F5EF;--pink-deep:#C77E5B;--mauve:#C77E5B;--mauve-soft:#F7F5EF;--blue:#F7F5EF;--blue-deep:#365744;--cream:#F7F5EF;--ink:#365744;--mute:#6d766e;--line:#e9e7df;--bad:#C77E5B;min-height:100vh;background:#F7F5EF;color:#365744;font-family:Inter,"Segoe UI",sans-serif;line-height:1.55}
.app *{background-image:none!important;box-shadow:none!important;transition:none!important;animation:none!important}
.app h1,.app h2,.app h3,.app h4,.app p,.app button,.app input,.app select,.app textarea{font-family:inherit}
.app button{transition:none}
.app :focus-visible{outline-color:#365744}
.page{animation:none}
.card,.kpi,.offer-card,.merchant-offer-card,.admin-table-card,.eco-recipe-card,.eco-offer-card,.admin-chart-card,.admin-category-card,.admin-impact-summary,.merchant-sales-card,.merchant-profile-card,.merchant-settings-card,.merchant-offers-section{border:1px solid var(--line);border-radius:6px;background:#fff;box-shadow:none!important}
.btn,.top-action.primary{border:1px solid #365744;border-radius:4px;background:#365744;color:#fff;box-shadow:none}
.btn:hover,.top-action.primary:hover{background:#2d4938}
.top-action{border-color:var(--line);border-radius:4px;background:#fff;color:#365744}
.top-action:hover{transform:none;border-color:#365744;background:#F7F5EF}
.top{position:relative;z-index:10;padding:0 20px;border:0;border-bottom:1px solid var(--line);background:#fff;box-shadow:none;backdrop-filter:none}
.top-head{max-width:1320px;margin:0 auto;padding:0;gap:22px}
.top h1{color:#365744;font-size:21px;font-weight:700}
.top h1::before{display:none}
.top p{margin:0;color:#6d766e}
.top-actions{gap:8px}
.public-top .top-head{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;min-height:68px}
.public-navigation{justify-content:center;gap:5px;overflow:visible;padding:0}
.public-navigation button{padding:9px 10px;border-bottom:2px solid transparent;color:#365744;font-size:13px}
.public-navigation button:hover{background:transparent;color:#C77E5B}
.public-navigation button.on{border-color:#365744;color:#365744}
.public-menu-toggle{display:none;align-items:center;justify-content:center;width:34px;height:34px;padding:0;border:1px solid var(--line);border-radius:4px;background:#fff;color:#365744;font-size:17px;cursor:pointer}
.workspace-top .top-head{min-height:64px}
.workspace-top .top-brand-link{grid-column:1}
.workspace-top .header-search{max-width:580px}
.workspace-header-caption{color:#6d766e}
.workspace-header-icon,.workspace-profile{box-shadow:none}
.workspace-layout{grid-template-columns:220px minmax(0,1fr);gap:30px;padding-top:26px}
.workspace-sidebar,.admin-sidebar{border:0;border-radius:0;background:transparent;box-shadow:none}
.workspace-sidebar{padding:8px 0}
.workspace-sidebar-heading{padding:3px 4px 14px}
.workspace-sidebar nav{gap:2px}
.workspace-sidebar nav button,.workspace-sidebar-bottom button{border-radius:4px;transition:none}
.workspace-sidebar nav button:hover,.workspace-sidebar-bottom button:hover{transform:none;background:#fff;color:#365744}
.workspace-sidebar nav button.active{background:#fff;color:#365744}
.workspace-sidebar nav button>span,.workspace-sidebar-bottom button>span{color:#365744}
.workspace-sidebar-bottom{border-color:var(--line)}
.admin-sidebar{padding:12px}
.admin-sidebar nav button{border-radius:4px}
.admin-sidebar nav button:hover,.admin-sidebar nav button.active{background:#F7F5EF;color:#365744}
.workspace-footer{border-color:var(--line);color:#6d766e}
.client-intro,.merchant-dashboard-heading{border:0;border-radius:6px;background:#fff;box-shadow:none}
.client-intro::after{display:none}
.client-intro h2,.merchant-dashboard-heading h2{color:#365744;font-size:28px;font-weight:650}
.client-eyebrow,.public-eyebrow{color:#C77E5B}
.client-search-panel{border-color:var(--line);border-radius:6px;background:#fff;box-shadow:none}
.client-search-field,.client-location,.location-gps{border-color:var(--line);border-radius:4px;box-shadow:none}
.category-button{border:1px solid var(--line);border-radius:4px;box-shadow:none}
.category-button:hover{transform:none}
.category-button.active{border-color:#365744;background:#365744;box-shadow:none}
.offer-card{transition:none}
.offer-card:hover{transform:none;box-shadow:none;border-color:#365744}
.offer-image,.offer-card img,.merchant-offer-main>img{border-radius:0}
.kpi,.merchant-dashboard-kpis .kpi,.eco-kpis .kpi,.admin-stat-grid .kpi{border:1px solid var(--line);border-radius:6px;background:#fff;box-shadow:none!important}
.kpi::before,.kpi::after{display:none}
.public-main{background:#F7F5EF}
.public-home{max-width:1280px;padding:32px clamp(16px,4vw,48px) 48px}
.public-home-hero{grid-template-columns:minmax(0,1fr) minmax(300px,.8fr);gap:48px;min-height:0;margin-bottom:50px;padding:clamp(22px,4vw,48px);border:0;border-radius:6px;background:#fff;box-shadow:none}
.public-home-copy h2{max-width:680px;color:#365744;font-size:clamp(36px,5vw,58px);font-weight:650;letter-spacing:-1.6px;line-height:1.12}
.public-home-copy>p{max-width:590px;color:#6d766e;font-size:15px}
.public-home-kicker{color:#C77E5B}
.public-home-actions{margin-top:22px}
.public-home-visual{min-height:330px}
.public-home-visual::before{display:none}
.public-home-visual>img{border-radius:6px;background:#F7F5EF;box-shadow:none}
.public-home-section{margin-bottom:52px}
.public-section-heading{margin-bottom:17px}
.public-section-heading h2,.public-how-intro h2{color:#365744;font-size:clamp(24px,3vw,34px);font-weight:650;letter-spacing:-.6px}
.public-section-heading p:not(.public-eyebrow),.public-how-intro>p:not(.public-eyebrow){color:#6d766e}
.public-featured-grid{gap:14px}
.public-featured-card{border:1px solid var(--line);border-radius:6px;background:#fff;box-shadow:none;transition:none}
.public-featured-card:hover{transform:none;box-shadow:none}
.public-featured-image{height:185px;border-radius:0;background:#F7F5EF}
.public-featured-image img{transition:none}
.public-featured-card:hover .public-featured-image img{transform:none}
.public-discount{border-radius:3px;background:#C77E5B}
.public-featured-copy{padding:14px}
.public-featured-copy h3{min-height:0;color:#365744;font-size:15px;font-weight:600}
.public-featured-price>b{color:#365744}
.public-featured-cta{width:100%;margin-top:12px;padding:8px 10px;border:1px solid #365744;border-radius:4px;background:#365744;color:#fff;font-size:12px;font-weight:650;cursor:pointer}
.public-featured-cta:hover{background:#2d4938}
.public-how-section{grid-template-columns:minmax(220px,.7fr) minmax(0,1.3fr);gap:40px;padding:0}
.public-how-step{grid-template-columns:34px minmax(0,1fr);gap:12px;padding:14px 0;border:0;border-bottom:1px solid var(--line);border-radius:0;background:transparent}
.public-how-step>span{width:30px;height:30px;border-radius:4px;background:#F7F5EF;color:#365744}
.public-how-step h3{color:#365744}
.public-how-step p{color:#6d766e}
.public-how-step>i{display:none}
.public-why-grid{gap:18px}
.public-why-grid article{padding:0;border:0;border-radius:0;background:transparent}
.public-why-grid article>span{width:32px;height:32px;border-radius:4px;background:#fff;color:#365744}
.public-why-grid h3{color:#365744}
.public-why-grid p{color:#6d766e}
.site-footer{grid-template-columns:minmax(0,1fr) auto auto;gap:14px 24px;margin-top:0;padding:22px clamp(16px,4vw,48px);border-top:1px solid var(--line);background:#fff}
.public-footer-brand b{color:#365744;font-family:inherit}
.site-footer nav{gap:8px 15px}
.site-footer nav button{color:#365744}
.public-footer-social{display:grid;gap:6px}
.public-social-chips{display:flex;gap:8px}
.public-social-chips i{padding:0;border:0;background:transparent;color:#365744;font-size:11px}
.site-footer>small{color:#6d766e}
input,select,textarea{border-radius:4px}
@media (max-width:900px){.public-top .top-head{gap:12px}.public-navigation{gap:0}.public-navigation button{padding-inline:7px;font-size:12px}.workspace-top .top-head{grid-template-columns:auto minmax(0,1fr) auto;gap:10px}.workspace-header-caption,.workspace-header-icon small,.workspace-profile>span:nth-child(2),.workspace-profile>i{display:none}.workspace-top .top-actions{gap:4px}.workspace-logout-top{padding:7px 9px;font-size:11px}.workspace-layout{grid-template-columns:195px minmax(0,1fr);gap:20px}}
@media (max-width:760px){.public-top .top-head{grid-template-columns:minmax(0,1fr) auto;min-height:60px;gap:8px}.public-top .top-brand-link{grid-column:1}.public-top .top-actions{grid-column:2;grid-row:1;gap:5px}.public-top .public-navigation{position:absolute;top:100%;right:12px;left:12px;z-index:20;display:none;align-items:stretch;flex-direction:column;gap:0;padding:6px;border:1px solid var(--line);border-radius:4px;background:#fff}.public-top .public-navigation.is-open{display:flex}.public-top .public-navigation button{width:100%;padding:10px;text-align:left}.public-menu-toggle{display:inline-flex}.workspace-layout{grid-template-columns:minmax(0,1fr);gap:12px;padding:14px 14px 28px}.workspace-sidebar{padding:8px}.workspace-admin-main{padding:12px 8px 26px}.public-home{padding-top:22px}.public-home-hero{grid-template-columns:minmax(0,1fr);gap:22px;margin-bottom:40px;padding:26px 20px}.public-home-copy h2{font-size:clamp(36px,8vw,52px)}.public-home-visual{width:100%;min-height:300px}.public-how-section{grid-template-columns:minmax(0,1fr);gap:18px}.site-footer{grid-template-columns:minmax(0,1fr);gap:12px}.site-footer nav{grid-column:auto;grid-row:auto}.public-footer-social{justify-self:start}.site-footer>small{grid-column:auto}}
@media (max-width:520px){.top{padding:0 12px}.top h1{font-size:19px}.top-actions{gap:4px}.public-top .top-actions .top-action{min-height:34px;padding:6px 8px;font-size:10px}.public-menu-toggle{width:32px;height:34px}.workspace-top .top-head{padding-bottom:8px}.public-home{padding:16px 14px 34px}.public-home-hero{gap:20px;padding:23px 17px}.public-home-copy h2{font-size:36px}.public-home-copy>p{font-size:13px}.public-home-visual{min-height:230px}.public-featured-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.public-featured-image{height:125px}.public-featured-copy{padding:10px}.public-featured-copy h3{font-size:12px}.public-featured-price{flex-wrap:wrap;gap:4px}.public-featured-price>b{font-size:15px}.public-featured-price>span{width:100%;margin-left:0}.public-featured-cta{margin-top:9px}.public-section-heading h2,.public-how-intro h2{font-size:25px}.public-why-grid{grid-template-columns:minmax(0,1fr);gap:13px}.admin-stat-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:360px){.top{padding-inline:9px}.top h1{font-size:17px}.top-actions{gap:3px}.public-top .top-actions .top-action{padding-inline:6px;font-size:9px}.public-menu-toggle{width:29px}.public-home{padding-inline:10px}.public-featured-grid{grid-template-columns:minmax(0,1fr)}.public-featured-image{height:170px}}
`;

/* ───────── Interface 1 : utilisateur (client) ───────── */
function Client({ offers, stores, onOrder, user, initialSearch = "", onSearchChange }) {
  const dist = 5;
  const [period, setPeriod] = useState("all");
  const [category, setCategory] = useState("all");
  const [localSearch, setLocalSearch] = useState(initialSearch);
  const search = onSearchChange ? initialSearch : localSearch;
  const setSearch = onSearchChange || setLocalSearch;
  const [location, setLocation] = useState("all");
  const [geo, setGeo] = useState(null);
  const [geoError, setGeoError] = useState("");
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoRadius, setGeoRadius] = useState("5");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [now, setNow] = useState(0);
  const [sel, setSel] = useState(null);
  const [f, setF] = useState(() => ({ name: user ? `${user.firstName} ${user.lastName}` : "", phone: user?.phone || "", qty: 1 }));
  const [done, setDone] = useState(null);
  const [orderError, setOrderError] = useState("");
  const [selectedContents, setSelectedContents] = useState({});
  const [purchaseMode, setPurchaseMode] = useState("whole");
  useEffect(() => {
    const initialClock = window.setTimeout(() => setNow(Date.now()), 0);
    const timer = window.setInterval(() => setNow(Date.now()), 30000);
    return () => {
      window.clearTimeout(initialClock);
      window.clearInterval(timer);
    };
  }, []);
  const canChooseProducts = hasProductChoices(sel);
  const store = (id) => stores.find((s) => s.id === id);
  const locations = [...new Map(stores.filter((s) => s.active).map((s) => [`${s.area || s.city}|${s.city}`, { area: s.area || s.city, city: s.city }])).values()]
    .sort((a, b) => a.city.localeCompare(b.city, "fr") || a.area.localeCompare(b.area, "fr"));
  const storeDistance = (merchant) => geo && merchant.coordinates
    ? distanceKm([geo.latitude, geo.longitude], merchant.coordinates)
    : null;
  const requestLocation = () => {
    if (!navigator.geolocation) {
      setGeoError("La géolocalisation n’est pas disponible sur cet appareil.");
      return;
    }
    setGeoLoading(true);
    setGeoError("");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setGeo({ latitude: position.coords.latitude, longitude: position.coords.longitude });
        setLocation("all");
        setGeoLoading(false);
      },
      (error) => {
        const messages = {
          1: "Autorisez l’accès à votre position dans les paramètres du navigateur.",
          2: "Votre position n’a pas pu être déterminée. Réessayez ou choisissez un quartier.",
          3: "La demande de position a expiré. Réessayez.",
        };
        setGeoError(messages[error.code] || "Impossible d’obtenir votre position.");
        setGeoLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  };
  const query = normalizeFoodText(search.trim());
  const invalidPriceRange = priceMin !== "" && priceMax !== "" && Number(priceMin) > Number(priceMax);
  const hasActiveFilters = Boolean(query || category !== "all" || location !== "all" || geo || priceMin || priceMax || period !== "all");
  const resetFilters = () => {
    setPeriod("all");
    setCategory("all");
    setSearch("");
    setLocation("all");
    setGeo(null);
    setGeoError("");
    setPriceMin("");
    setPriceMax("");
  };
  const list = offers.filter((o) => {
    const merchant = store(o.storeId);
    const categoryLabel = OFFER_CATEGORIES.find(([id]) => id === offerCategory(o))?.[1] || "";
    const searchable = normalizeFoodText(`${o.title} ${categoryLabel} ${o.extra || ""} ${(o.contents || []).map((item) => item.name).join(" ")} ${merchant.name} ${merchant.address || ""} ${merchant.area} ${merchant.city}`);
    const expired = o.period === "night" && o.expiresAt && now >= new Date(o.expiresAt).getTime();
    const distance = storeDistance(merchant);
    return !o.archived && o.moderationStatus !== "rejected" && !expired && offerStock(o) > 0 && merchant.active
      && (geo ? distance !== null && distance <= Number(geoRadius) : o.dist <= dist)
      && (period === "all" || (o.period || "night") === period)
      && (category === "all" || offerCategory(o) === category)
      && (location === "all" || (merchant.area || merchant.city) === location)
      && (priceMin === "" || o.price >= Number(priceMin))
      && (priceMax === "" || o.price <= Number(priceMax))
      && (!query || searchable.includes(query));
  }).sort((a, b) => {
    if (a.period === b.period) return 0;
    return a.period === "day" ? -1 : 1;
  });
  const selectedItems = canChooseProducts
    ? sel.contents.filter((item) => (purchaseMode === "whole" || selectedContents[item.id]) && contentStock(sel, item) > 0)
    : [];
  const selectedOfferExpired = Boolean(sel?.period === "night" && sel.expiresAt && now >= new Date(sel.expiresAt).getTime());
  const selectedStock = canChooseProducts
    ? purchaseMode === "whole"
      ? Math.min(...sel.contents.map((item) => contentStock(sel, item)))
      : selectedItems.length
        ? Math.min(...selectedItems.map((item) => contentStock(sel, item)))
        : 0
    : 0;
  const selectedUnitPrice = selectedItems.reduce((total, item) => total + item.price, 0);
  const selectedUnitNormal = selectedItems.reduce((total, item) => total + item.normal, 0);
  const reservationUnitPrice = canChooseProducts && purchaseMode === "whole" ? sel?.price : selectedUnitPrice;
  const reservationUnitNormal = canChooseProducts && purchaseMode === "whole" ? sel?.normal : selectedUnitNormal;
  const reserve = () => {
    setOrderError("");
    if (selectedOfferExpired) return setOrderError("Cette offre de nuit a expiré à minuit et ne peut plus être réservée.");
    const phoneDigits = f.phone.replace(/\D/g, "");
    const qty = Number(f.qty);
    if (!f.name.trim()) return setOrderError("Indiquez votre nom pour continuer.");
    if (phoneDigits.length < 8) return setOrderError("Indiquez un numéro de téléphone valide (au moins 8 chiffres).");
    const maxQty = canChooseProducts ? selectedStock : sel.left;
    if (!Number.isInteger(qty) || qty < 1 || qty > maxQty) return setOrderError("La quantité demandée n’est pas disponible pour cette offre.");
    if (canChooseProducts && selectedItems.length === 0) return setOrderError("Choisissez au moins un produit du panier.");
    const chosenContents = selectedItems.map((item) => ({
      id: item.id,
      name: item.name,
      qty,
      price: item.price,
      normal: item.normal,
    }));
    const result = onOrder({
      offerId: sel.id,
      name: f.name,
      phone: f.phone,
      qty,
      selectedItems: chosenContents,
      productCount: canChooseProducts ? chosenContents.reduce((total, item) => total + item.qty, 0) : qty,
      totalPrice: canChooseProducts ? reservationUnitPrice * qty : sel.price * qty,
      totalNormal: canChooseProducts ? reservationUnitNormal * qty : sel.normal * qty,
    });
    if (!result.ok) return setOrderError(result.error);
    setDone(result.order);
  };
  const initialReservationForm = () => ({ name: user ? `${user.firstName} ${user.lastName}` : "", phone: user?.phone || "", qty: 1 });
  const close = () => { setSel(null); setDone(null); setOrderError(""); setSelectedContents({}); setPurchaseMode("whole"); setF(initialReservationForm()); };

  if (sel) {
    const s = store(sel.storeId);
    const shareAmount = canChooseProducts ? reservationUnitPrice * f.qty : sel.price * f.qty;
    const wa = `https://wa.me/?text=${encodeURIComponent(`Offre anti-gaspi : ${sel.title} à ${dt(shareAmount)} chez ${s.name}, retrait à ${sel.pickup}.`)}`;
    return (
      <div className="page client-page">
        <button className="btn ghost sm" onClick={close}>Retour aux offres</button>
        <div className="card" style={{ marginTop: 12 }}>
          <img className="offer-detail-image" src={sel.image || (sel.kind === "plat" ? FOOD_IMAGES.meal : FOOD_IMAGES.groceries)} alt={sel.title} />
          <h2 style={{ margin: "0 0 4px" }}>{sel.title}</h2>
          <div className="mute">{s.name} · {[s.address, s.area, s.city].filter(Boolean).join(", ")} · à {geo && storeDistance(s) !== null ? `${storeDistance(s).toFixed(1)} km estimés` : `${sel.dist} km`} {s.verified && <span className="pill g">Commerçant vérifié</span>}</div>
          <div className="merchant-contact-grid">
            <p><b>Téléphone :</b> {s.phone || "Non renseigné"}</p>
            <p><b>Horaires :</b> {s.hours || "Non renseignés"}</p>
            <p><b>Modalités de retrait :</b> {sel.pickupInfo || s.pickupInfo || "À confirmer auprès du commerce."}</p>
          </div>
          <div className="offer-detail-price" aria-label="Comparaison des prix">
            <div><span className="offer-price-caption">{sel.price < sel.normal ? "Prix réduit" : "Prix"}</span><span className="new">{dt(sel.price)}</span></div>
            {sel.price < sel.normal && <div><span className="offer-price-caption">Prix initial</span><span className="old">{dt(sel.normal)}</span></div>}
            <span className="mute">pour l’offre complète</span>
          </div>
          <p><span className={`pill ${sel.period === "day" ? "" : "g"}`}>{sel.period === "day" ? "Offre du jour · prix normal" : "Offre de nuit · remise"}</span>
            {sel.period !== "day" && <span className="mute" style={{ marginLeft: 8 }}>Valable jusqu’à minuit</span>}</p>
          <div className="offer-serves" aria-label="Nombre de personnes servies pour l’offre complète">
            <span className="offer-serves-icon" aria-hidden="true">👥</span>
            <span>
              <span className="offer-serves-label">Personnes servies (offre complète)</span>
              <strong>{sel.serves ? `${sel.serves} personne${sel.serves > 1 ? "s" : ""}` : "Non précisé"}</strong>
            </span>
          </div>
          <p className="mute" style={{ margin: 0 }}>{sel.extra}</p>
          <section className="offer-food-details" aria-label="Ingrédients, allergènes et date limite">
            <h3 className="client-offers-heading">Ingrédients et conservation</h3>
            <p><b>Ingrédients :</b> {sel.ingredients?.length ? sel.ingredients.join(", ") : "Non renseignés."}</p>
            <p><b>Allergènes :</b> {sel.allergens?.length ? sel.allergens.join(", ") : mentionedAllergens(`${sel.title} ${sel.extra}`).join(", ") || "Non renseignés; vérifiez auprès du commerçant avant réservation."}</p>
            <p><b>Date limite (DLC/DDM) :</b> {formatDate(sel.expiryDate || demoExpiryDate(sel.extra))}</p>
          </section>
          {sel.contents?.length > 0 && (
            <section aria-label="Contenu du panier">
              <h3 className="client-offers-heading">Composants et prix</h3>
              {canChooseProducts && <p className="basket-note">Le panier comprend les composants ci-dessous. Vous pouvez acheter l’offre complète ou personnaliser votre sélection ; le prix personnalisé correspond à la somme des prix des articles choisis.</p>}
              <div className="basket-contents">
                {sel.contents.map((item) => {
                  const stock = contentStock(sel, item);
                  return (
                    <div className="basket-content" key={item.id}>
                      <b>{item.name}</b>
                      <span><span className="new">{dt(item.price)}</span>{item.price < item.normal && <span className="old">{dt(item.normal)}</span>}</span>
                      <span className="mute">{stock} disponible(s)</span>
                    </div>
                  );
                })}
              </div>
              {sel.recipes?.length > 0 && (
                <>
                  <h3 className="client-offers-heading">Idées de recettes et anti-gaspi</h3>
                  <ul className="basket-recipes">{sel.recipes.map((recipe) => <li key={recipe}>{recipe}</li>)}</ul>
                </>
              )}
            </section>
          )}
          <p>{canChooseProducts ? "Quantité possible pour cette sélection :" : "Quantité disponible :"} <b>{canChooseProducts ? selectedStock : sel.left}</b> · Retrait jusqu’à <b>{sel.pickup}</b></p>
          <p className="mute">Paiement en espèces à la récupération. Pas de paiement en ligne.</p>
        </div>
        {done ? (
          <div className="ok reservation-confirmation" role="status" aria-live="polite">
            <div className="reservation-confirmation-title"><span aria-hidden="true">✓</span><b>Réservation confirmée</b></div>
            <p style={{ margin: "7px 0 0" }}>Merci de contribuer à réduire le gaspillage alimentaire.</p>
            <span className="offer-price-caption">Code de retrait</span>
            <div className="code">{done.code}</div>
            {done.selectedItems?.length > 0 && <p>Produits choisis : {done.selectedItems.map((item) => `${item.name} x${item.qty}`).join(", ")}</p>}
            <p><b>Total à payer au retrait : {dt(done.totalPrice)}</b></p>
            <div className="mute">Montrez ce code au commerçant. Les notifications et rappels sont simulés dans cette démonstration; aucun SMS ne sera envoyé.</div>
            <a className="btn alt sm" style={{ display: "inline-block", marginTop: 10, textDecoration: "none" }} href={wa} target="_blank" rel="noreferrer">Partager avec mes voisines</a>
          </div>
        ) : (
          <div className="card">
            <label htmlFor="n">Nom</label><input id="n" autoComplete="name" value={f.name} onChange={(e) => { setF({ ...f, name: e.target.value }); setOrderError(""); }} />
            <label htmlFor="p">Téléphone</label><input id="p" type="tel" autoComplete="tel" inputMode="tel" value={f.phone} onChange={(e) => { setF({ ...f, phone: e.target.value }); setOrderError(""); }} />
            {canChooseProducts && (
              <fieldset className="basket-choice">
                <legend>Que souhaitez-vous acheter ?</legend>
                <label className="basket-mode">
                  <input type="radio" name="purchase-mode" checked={purchaseMode === "whole"} onChange={() => setPurchaseMode("whole")} />
                  Acheter tout le panier <span className="mute">({dt(sel.price)} par panier)</span>
                </label>
                <label className="basket-mode">
                  <input type="radio" name="purchase-mode" checked={purchaseMode === "selected"} onChange={() => {
                    setSelectedContents(Object.fromEntries(sel.contents.filter((item) => contentStock(sel, item) > 0).map((item) => [item.id, true])));
                    setPurchaseMode("selected");
                  }} />
                  Personnaliser le panier
                </label>
                {purchaseMode === "selected" && (
                  <>
                    <p className="mute" style={{ margin: "0 0 0 25px" }}>Décochez les produits que vous ne souhaitez pas acheter.</p>
                    <div className="basket-contents basket-form-contents">
                      {sel.contents.map((item) => {
                        const stock = contentStock(sel, item);
                        return (
                          <div className="basket-content" key={item.id}>
                            <label>
                              <input type="checkbox" checked={Boolean(selectedContents[item.id])} disabled={stock === 0} onChange={(event) => setSelectedContents((previous) => ({ ...previous, [item.id]: event.target.checked }))} />
                              <span>{item.name}</span>
                            </label>
                            <span className="new">{dt(item.price)}</span>
                            <span className="mute">{stock} disponible(s)</span>
                          </div>
                        );
                      })}
                    </div>
                  </>
                )}
              </fieldset>
            )}
            {canChooseProducts && purchaseMode === "selected" && (
              <div className="basket-note" aria-live="polite">
                <b>Votre offre personnalisée :</b>
                {selectedItems.length > 0 ? (
                  <>
                    <ul className="basket-recipes">
                      {selectedItems.map((item) => <li key={item.id}>{item.name} : {dt(item.price)} × {f.qty} = {dt(item.price * Number(f.qty))}</li>)}
                    </ul>
                    <b>Total personnalisé : {dt(reservationUnitPrice * Number(f.qty))}</b>
                    {reservationUnitPrice < reservationUnitNormal && <span className="mute"> (prix normal : {dt(reservationUnitNormal * Number(f.qty))})</span>}
                  </>
                ) : <p style={{ margin: "4px 0 0" }}>Sélectionnez au moins un composant pour calculer le prix.</p>}
              </div>
            )}
            <label htmlFor="q">{canChooseProducts && purchaseMode === "whole" ? "Nombre de paniers" : canChooseProducts ? "Nombre d’exemplaires de chaque produit choisi" : "Quantité"}</label>
            <input id="q" type="number" min="1" step="1" max={canChooseProducts ? selectedStock : sel.left} value={f.qty} onChange={(e) => {
              const rawValue = Number.parseInt(e.target.value, 10);
              const nextQty = Number.isFinite(rawValue) && rawValue > 0 ? rawValue : 1;
              setF({ ...f, qty: Math.min(canChooseProducts ? selectedStock : sel.left, nextQty) });
            }} />
            <p className="basket-total"><b>Total à payer au retrait : {dt(canChooseProducts ? reservationUnitPrice * f.qty : sel.price * f.qty)}</b></p>
            {canChooseProducts && Number(f.qty) > selectedStock && <p className="mute">Réduisez la quantité ou choisissez d’autres produits disponibles.</p>}
            {selectedOfferExpired && <p className="mute">Cette offre de nuit a expiré à minuit et ne peut plus être réservée.</p>}
            {orderError && <p className="reservation-error" role="alert">{orderError}</p>}
            <button className="btn" style={{ width: "100%" }} onClick={reserve} disabled={selectedOfferExpired || (canChooseProducts && (selectedItems.length === 0 || Number(f.qty) > selectedStock))}>Réserver</button>
          </div>
        )}
      </div>
    );
  }
  return (
    <div className="page client-page">
      <section className="client-intro">
        <div className="client-intro-copy">
          <p className="client-eyebrow">Mieux manger, moins gaspiller</p>
          <h2>Les bons plans près de chez vous</h2>
          <p>Découvrez les surplus du jour et réservez directement auprès des commerces de votre quartier.</p>
        </div>
        <span className="client-demo-pill">Démo locale</span>
      </section>
      <section className="client-search-panel" aria-label="Recherche et filtres des offres">
        <div className="client-search-row">
          <label className="client-search-field"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg><input type="search" aria-label="Rechercher une offre" placeholder="Chercher des bons plans à proximité..." value={search} onChange={(e) => setSearch(e.target.value)} /></label>
          <div className="client-location-controls">
            <label className="client-location" title="Choisir un quartier ou une zone"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg><select aria-label="Quartier ou zone" value={location} onChange={(event) => { setLocation(event.target.value); setGeo(null); setGeoError(""); }}><option value="all">Grand Tunis</option>{locations.map(({ area, city }) => <option key={`${area}-${city}`} value={area}>{area} ({city})</option>)}</select></label>
            <button className={`location-gps ${geo ? "active" : ""}`} type="button" onClick={requestLocation} disabled={geoLoading} aria-label="Utiliser ma position GPS" title="Utiliser ma position GPS">
              <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/></svg>
              <span>{geoLoading ? "Localisation…" : geo ? "Position active" : "Autour de moi"}</span>
            </button>
          </div>
        </div>
        <div className="client-price-filters" role="group" aria-label="Filtrer par prix">
          <label htmlFor="price-min">Prix minimum (DT)<input id="price-min" type="number" min="0" step="0.1" value={priceMin} onChange={(event) => setPriceMin(event.target.value)} /></label>
          <label htmlFor="price-max">Prix maximum (DT)<input id="price-max" type="number" min="0" step="0.1" value={priceMax} onChange={(event) => setPriceMax(event.target.value)} /></label>
        </div>
      </section>
      {invalidPriceRange && <p className="location-error" role="alert">Le prix minimum doit être inférieur ou égal au prix maximum.</p>}
      {geo && <p className="mute location-status" role="status">Position GPS activée. Les distances sont estimées à partir de la zone enregistrée du commerce.
        <label className="location-radius">Rayon
          <select aria-label="Rayon de recherche" value={geoRadius} onChange={(event) => setGeoRadius(event.target.value)}><option value="1">1 km</option><option value="3">3 km</option><option value="5">5 km</option><option value="10">10 km</option><option value="20">20 km</option><option value="50">50 km</option></select>
        </label>
      </p>}
      {geoError && <p className="location-error" role="alert">{geoError}</p>}
      <div className="client-categories" role="group" aria-label="Catégories d'offres">
        {OFFER_CATEGORIES.map(([value, label, icon]) => <button key={value} type="button" className={`category-button ${category === value ? "active" : ""}`} aria-pressed={category === value} onClick={() => setCategory(value)}><span className="category-icon" aria-hidden="true">{icon}</span>{label}</button>)}
      </div>
      <div className="client-periods" role="group" aria-label="Moment de l'offre">
        {[["all", "Toutes les offres"], ["day", "☀️ Offres du jour"], ["night", "🌙 Offres de nuit"]].map(([value, label]) => (
          <button key={value} type="button" className={`chip ${period === value ? "on" : ""}`} aria-pressed={period === value} onClick={() => setPeriod(value)}>{label}</button>
        ))}
      </div>
      <div className="client-results-heading">
        <div className="client-results-title">
          <h3 className="client-offers-heading">{period === "day" ? "Offres du jour · prix normal" : period === "night" ? "Offres de nuit · remises jusqu’à minuit" : "Offres du jour et de nuit"}</h3>
          <span className="client-results-count" aria-live="polite">{list.length} offre{list.length === 1 ? "" : "s"}</span>
        </div>
        {hasActiveFilters && <button className="client-clear-filters" type="button" onClick={resetFilters}>Réinitialiser les filtres</button>}
      </div>
      <p className="mute client-period-note">Les offres du jour sont publiées le matin au prix normal. Le soir, retrouvez les surplus à prix réduit jusqu’à minuit.</p>
      {list.length === 0 && <p className="mute" role="status">Aucune offre ne correspond à votre recherche. Essayez d’autres filtres ou réinitialisez-les.</p>}
      <div className="offer-grid">
        {list.map((o) => {
          const hasContents = hasProductChoices(o);
          const completeOffers = hasContents ? Math.min(...o.contents.map((item) => contentStock(o, item))) : o.left;
          const availableItems = hasContents ? o.contents.reduce((total, item) => total + contentStock(o, item), 0) : 0;
          return (
          <article key={o.id} className="card offer-card">
            <div className="offer-photo"><img src={o.image || (o.kind === "plat" ? FOOD_IMAGES.meal : FOOD_IMAGES.groceries)} alt={o.title} loading="lazy" /><span className={`pill offer-discount ${o.period === "day" ? "" : "g"}`}>{o.period === "day" ? "☀️ Jour" : `🌙 -${Math.round((1 - o.price / o.normal) * 100)} %`}</span></div>
            <div className="offer-content">
              <div className="row"><span className="pill">Retrait {o.pickup}</span><span className="mute">{hasContents ? `${completeOffers} offre${completeOffers === 1 ? "" : "s"} complète${completeOffers === 1 ? "" : "s"} · ${availableItems} article${availableItems === 1 ? "" : "s"}` : `${o.left} restant(s)`}</span></div>
              <h3>{o.title}</h3>
              <div className="mute">{store(o.storeId).name} · {[store(o.storeId).area, store(o.storeId).city].filter(Boolean).join(", ")} · {geo ? `${storeDistance(store(o.storeId)).toFixed(1)} km estimés` : `${o.dist} km`}{o.period !== "day" ? " · jusqu’à minuit" : " · prix normal"}</div>
              <div className="row offer-bottom">
                <span className="offer-prices" aria-label={o.price < o.normal ? `Prix réduit ${dt(o.price)}, prix initial ${dt(o.normal)}` : `Prix ${dt(o.price)}`}>
                  <span className="offer-price-caption">{o.price < o.normal ? "Prix réduit" : "Prix"}</span>
                  <span><span className="new">{dt(o.price)}</span>{o.price < o.normal && <span className="old">{dt(o.normal)}</span>}</span>
                </span>
                <button className="btn sm offer-view" onClick={() => { setSel(o); setSelectedContents({}); setPurchaseMode("whole"); setF(initialReservationForm()); setDone(null); setOrderError(""); }}>Voir l'offre</button>
              </div>
            </div>
          </article>
          );
        })}
      </div>
    </div>
  );
}

function ContributionCard({ title, percentage, description, encouragement }) {
  const emoji = percentage >= 75 ? "🏆" : percentage >= 40 ? "🌱" : percentage > 0 ? "💪" : "🌍";
  return (
    <section className="card impact-card contribution-card" aria-label={title}>
      <div className="contribution-heading">
        <div>
          <h3>{title}</h3>
          <strong className="contribution-value">{percentage} %</strong>
        </div>
        <span className="contribution-emoji" aria-hidden="true">{emoji}</span>
      </div>
      <div className="contribution-progress" role="progressbar" aria-label={title} aria-valuenow={percentage} aria-valuemin="0" aria-valuemax="100">
        <i style={{ width: `${percentage}%` }} />
      </div>
      <p className="mute" style={{ margin: 0 }}>{description}</p>
      <p className="contribution-encouragement">{encouragement}</p>
    </section>
  );
}

function ClientDashboard({ offers, stores, orders, user, onBrowse }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 60000);
    return () => window.clearInterval(timer);
  }, []);
  const phoneDigits = user?.role === "client" ? user.phone.replace(/\D/g, "") : "";
  const mine = user?.role === "merchant"
    ? []
    : orders.filter((order) => phoneDigits
      ? order.phone.replace(/\D/g, "") === phoneDigits
      : order.mine);
  const collected = mine.filter((order) => order.status === "retiré");
  const pending = mine.filter((order) => ["réservé", "accepté"].includes(order.status));
  const offerFor = (order) => offers.find((offer) => offer.id === order.offerId);
  const collectedQuantity = collected.reduce((total, order) => total + orderProductCount(order), 0);
  const savedMoney = collected.reduce((total, order) => {
    const offer = offerFor(order);
    return total + (offer ? Math.max(0, orderSavings(order, offer)) : 0);
  }, 0);
  const reservedQuantity = pending.reduce((total, order) => total + orderProductCount(order), 0);
  const distinctOffers = new Map(mine.map((order) => [order.offerId, offerFor(order)]));
  const initialStock = [...distinctOffers.values()].reduce((total, offer) => total + (offer ? offer.qty * (hasProductChoices(offer) ? offer.contents.length : 1) : 0), 0);
  const wasteReduction = initialStock ? Math.min(100, Math.round((collectedQuantity / initialStock) * 100)) : 0;
  const favorite = collected.reduce((counts, order) => {
    const offer = offerFor(order);
    if (!offer) return counts;
    const category = offerCategory(offer);
    counts.set(category, (counts.get(category) || 0) + orderProductCount(order));
    return counts;
  }, new Map());
  const favoriteCategory = [...favorite.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
  const favoriteLabel = OFFER_CATEGORIES.find(([value]) => value === favoriteCategory)?.[1];
  const recentNotifications = mine.slice(0, 3);
  const activeOffers = offers.filter((offer) => {
    const store = stores.find((item) => item.id === offer.storeId);
    const expired = offer.period === "night" && offer.expiresAt && now >= new Date(offer.expiresAt).getTime();
    return !offer.archived && offer.moderationStatus !== "rejected" && !expired && offerStock(offer) > 0 && store?.active;
  });
  const latestOffers = activeOffers
    .filter((offer) => {
      const created = offer.createdAt ? new Date(offer.createdAt).getTime() : 0;
      const age = now - created;
      const isRecent = created > 0 && age >= 0 && age < 7 * 24 * 60 * 60 * 1000;
      return isRecent || offer.price < offer.normal;
    })
    .sort((a, b) => {
      const aCreated = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const bCreated = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      if (aCreated !== bCreated) return bCreated - aCreated;
      const aIsPromotion = a.price < a.normal;
      const bIsPromotion = b.price < b.normal;
      if (aIsPromotion !== bIsPromotion) return aIsPromotion ? -1 : 1;
      return a.title.localeCompare(b.title, "fr");
    })
    .slice(0, 4);
  const ingredientText = normalizeFoodText(activeOffers.map((offer) => [
    offer.title,
    offer.extra,
    ...(offer.ingredients || []),
    ...(offer.contents || []).map((item) => item.name),
  ].join(" ")).join(" "));
  const recipeSuggestions = RECIPE_SUGGESTIONS
    .filter((recipe) => recipe.ingredients.every((ingredient) => ingredientText.includes(ingredient)))
    .slice(0, 3);
  const [personCount, setPersonCount] = useState(2);
  const numberOfPeople = Math.max(1, Math.min(20, Number(personCount) || 1));
  const recommendationOffers = activeOffers.filter((offer) => Number.isFinite(offer.serves) && offer.serves > 0).slice(0, 4);

  const platformCollected = orders.filter((order) => order.status === "retiré");
  const platformProductsSaved = platformCollected.reduce((total, order) => total + orderProductCount(order), 0);
  const platformSavings = platformCollected.reduce((total, order) => {
    const offer = offerFor(order);
    return total + (offer ? Math.max(0, orderSavings(order, offer)) : 0);
  }, 0);
  const platformCategories = OFFER_CATEGORIES.filter(([id]) => id !== "all").map(([id, label]) => {
    const categoryOrders = platformCollected.filter((order) => {
      const offer = offerFor(order);
      return offer && offerCategory(offer) === id;
    });
    const products = categoryOrders.reduce((total, order) => total + orderProductCount(order), 0);
    const savings = categoryOrders.reduce((total, order) => {
      const offer = offerFor(order);
      return total + (offer ? Math.max(0, orderSavings(order, offer)) : 0);
    }, 0);
    return { id, label, products, savings };
  }).filter((category) => category.products > 0);
  const maxCategoryProducts = Math.max(1, ...platformCategories.map((category) => category.products));
  const maxCategorySavings = Math.max(1, ...platformCategories.map((category) => category.savings));
  const pickupDays = new Map(MANAGER_SALES_DAYS.map((day) => [day.key, 0]));
  let hasDatedPickups = false;
  platformCollected.forEach((order) => {
    if (!order.pickedUpAt) return;
    const date = new Date(order.pickedUpAt);
    if (Number.isNaN(date.getTime())) return;
    hasDatedPickups = true;
    const key = MANAGER_DATE_KEY(date);
    if (pickupDays.has(key)) pickupDays.set(key, pickupDays.get(key) + orderProductCount(order));
  });
  const maxDailyPickups = Math.max(1, ...pickupDays.values());
  const updatePeople = (event) => setPersonCount(event.target.value);
  const name = user?.role === "client" ? user.firstName : "";

  return (
    <main className="page client-page" aria-label="Tableau de bord client" id="client-overview">
      <section className="client-intro">
        <div className="client-intro-copy">
          <p className="client-eyebrow">Votre espace anti-gaspi</p>
          <h2>{name ? `Bonjour ${name}, voici votre impact` : "Votre impact anti-gaspillage"}</h2>
          <p>Les économies et produits sauvés de votre profil sont calculés à partir des retraits enregistrés sur cet appareil.</p>
        </div>
        <span className="client-demo-pill">Calcul local</span>
      </section>

      <div className="grid impact-grid" id="client-savings">
        <div className="kpi impact-kpi"><b>{dt(savedMoney)}</b><span>économies sur vos commandes retirées</span></div>
        <div className="kpi impact-kpi"><b>{collectedQuantity}</b><span>produits récupérés par vous</span></div>
        <div className="kpi impact-kpi"><b>{(collectedQuantity * KG_PAR_PRODUIT).toFixed(1).replace(".", ",")} kg</b><span>nourriture sauvée · estimation</span></div>
        <div className="kpi impact-kpi"><b>{reservedQuantity}</b><span>produits réservés, retrait en attente</span></div>
      </div>

      <ContributionCard
        title="Votre contribution anti-gaspi"
        percentage={wasteReduction}
        description={mine.length
          ? `${collectedQuantity} produit(s) réellement retiré(s) sur ${initialStock} unité(s) des offres que vous avez choisies. Les réservations en attente ne sont pas comptées comme nourriture sauvée.`
          : "Les retraits confirmés apparaîtront ici; une réservation en attente n’est pas encore comptée comme sauvée."}
        encouragement={collectedQuantity ? "Bravo, votre retrait contribue concrètement à limiter le gaspillage !" : "Récupérez une offre réservée pour commencer à mesurer votre impact."}
      />

      <section className="eco-section" aria-labelledby="eco-heading">
        <div className="eco-section-heading">
          <div><p className="client-eyebrow">Indicateurs issus des données locales</p><h2 id="eco-heading">Impact écologique collectif</h2></div>
          <span className="pill">Inclut les réservations de démonstration</span>
        </div>
        <div className="grid eco-kpis">
          <div className="kpi"><b>{platformProductsSaved}</b><span>produits retirés</span></div>
          <div className="kpi"><b>{(platformProductsSaved * KG_PAR_PRODUIT).toFixed(1).replace(".", ",")} kg</b><span>nourriture sauvée · estimation</span></div>
          <div className="kpi"><b>{dt(platformSavings)}</b><span>économies calculées après retrait</span></div>
          <div className="kpi"><b>{orders.length}</b><span>réservations locales au total</span></div>
        </div>
        <p className="eco-assumption">Estimation du poids : hypothèse de {KG_PAR_PRODUIT.toFixed(1).replace(".", ",")} kg par produit retiré. Les réservations non retirées ne contribuent pas aux produits, kilogrammes ou économies sauvés.</p>
        <div className="eco-chart-grid">
          <section className="card eco-chart-card">
            <h3>Produits sauvés par catégorie</h3>
            <p className="mute">Quantités issues des réservations au statut « retiré ».</p>
            {platformCategories.length ? (
              <div className="eco-bars" role="img" aria-label="Graphique des produits sauvés par catégorie">
                {platformCategories.map((category) => (
                  <div className="eco-bar-row" key={category.id}>
                    <span>{category.label}</span><div><i style={{ width: `${(category.products / maxCategoryProducts) * 100}%` }} /></div><b>{category.products}</b>
                  </div>
                ))}
              </div>
            ) : <p className="eco-empty" role="status">Aucune commande retirée disponible pour construire ce graphique.</p>}
          </section>
          <section className="card eco-chart-card">
            <h3>Économies par catégorie</h3>
            <p className="mute">Différence prix normal/réduit sur les offres retirées.</p>
            {platformCategories.length ? (
              <div className="eco-bars savings-bars" role="img" aria-label="Graphique des économies par catégorie">
                {platformCategories.map((category) => (
                  <div className="eco-bar-row" key={category.id}>
                    <span>{category.label}</span><div><i style={{ width: `${(category.savings / maxCategorySavings) * 100}%` }} /></div><b>{dt(category.savings)}</b>
                  </div>
                ))}
              </div>
            ) : <p className="eco-empty" role="status">Aucune économie ne peut être calculée sans retrait confirmé.</p>}
          </section>
          <section className="card eco-chart-card eco-trend-card">
            <h3>Retraits des 7 derniers jours</h3>
            <p className="mute">Nombre de produits retirés par jour, selon les dates enregistrées.</p>
            {hasDatedPickups ? (
              <div className="eco-trend" role="img" aria-label="Évolution des produits retirés sur sept jours">
                {MANAGER_SALES_DAYS.map((day) => {
                  const value = pickupDays.get(day.key);
                  return <div className="eco-trend-day" key={day.key}><b>{value}</b><i style={{ height: `${value ? Math.max(7, (value / maxDailyPickups) * 100) : 2}%` }} /><small>{day.label}</small></div>;
                })}
              </div>
            ) : <p className="eco-empty" role="status">Non disponible : les retraits chargés n’ont pas de date. Les prochains retraits datés alimenteront ce graphique.</p>}
          </section>
        </div>
      </section>

      <section className="card impact-card client-notifications" aria-labelledby="client-notifications-heading">
        <div className="row"><h3 id="client-notifications-heading">Vos notifications personnalisées</h3><span className="pill">Simulation locale</span></div>
        {name && <p className="mute">Bonjour {name}, ces alertes concernent votre profil et vos réservations.</p>}
        {recentNotifications.length ? (
          <ul className="client-notification-list">
            {recentNotifications.map((order) => {
              const offer = offerFor(order);
              const collectedOrder = order.status === "retiré";
              const savings = offer ? Math.max(0, orderSavings(order, offer)) : null;
              return (
                <li className={`client-notification ${collectedOrder ? "is-collected" : ""}`} key={order.id}>
                  <span className="client-notification-dot" aria-hidden="true" />
                  <div>
                    <p>{collectedOrder
                      ? `Retrait confirmé : ${offer?.title || "offre"}.${savings !== null ? ` Économie réalisée : ${dt(savings)}.` : ""}`
                      : `Votre réservation est au statut « ${order.status} » : ${offer?.title || "offre indisponible"}. ${order.code ? `Présentez le code ${order.code} au retrait.` : ""}`}</p>
                    <small>{formatDateTime(order.createdAt)} · Notification affichée dans cette démonstration, sans SMS ni service externe.</small>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : <p className="mute" style={{ margin: "10px 0 0" }}>Aucune notification de réservation pour ce profil. Les confirmations et changements de statut apparaîtront ici.</p>}
      </section>

      <section className="card eco-offer-alerts" aria-labelledby="offer-alerts-heading">
        <div className="row"><div><p className="client-eyebrow">Alertes locales</p><h3 id="offer-alerts-heading">Nouvelles offres et promotions</h3></div><span className="pill">Mises à jour du navigateur</span></div>
        {favoriteLabel && <p className="eco-personal-tip">Selon vos retraits, vous appréciez surtout « {favoriteLabel} ».</p>}
        {latestOffers.length ? (
          <div className="eco-offer-grid">
            {latestOffers.map((offer) => {
              const offerStore = stores.find((item) => item.id === offer.storeId);
              const age = offer.createdAt ? now - new Date(offer.createdAt).getTime() : -1;
              const isNew = age >= 0 && age < 7 * 24 * 60 * 60 * 1000;
              return (
                <article className="eco-offer-card" key={offer.id}>
                  <span className={`pill ${offer.price < offer.normal ? "g" : ""}`}>{isNew ? "Nouvelle offre" : "Promotion"}</span>
                  <b>{offer.title}</b><small>{offerStore?.name || "Commerce local"} · {offerStock(offer)} disponible(s)</small>
                  <span>{dt(offer.price)}{offer.price < offer.normal && <span className="old">{dt(offer.normal)}</span>}</span>
                </article>
              );
            })}
          </div>
        ) : <p className="mute">Aucune nouvelle offre ni promotion disponible pour le moment.</p>}
        <p className="eco-disclaimer">Alertes simulées à partir des offres enregistrées ici; aucune notification push ou alerte externe n’est envoyée.</p>
        <button className="btn ghost sm" type="button" onClick={onBrowse}>Parcourir les offres disponibles</button>
      </section>

      <section className="card eco-recommendations" aria-labelledby="quantity-heading">
        <div className="eco-section-heading">
          <div><p className="client-eyebrow">Conseil de quantité</p><h3 id="quantity-heading">Combien prévoir pour votre repas&nbsp;?</h3></div>
          <label className="eco-people-control" htmlFor="people-count">Personnes<input id="people-count" aria-label="Nombre de personnes" type="number" min="1" max="20" value={numberOfPeople} onChange={updatePeople} /></label>
        </div>
        <p className="mute">Calcul : quantité recommandée = nombre de personnes ÷ personnes servies par offre, arrondi au supérieur et limité au stock actuel.</p>
        {recommendationOffers.length ? (
          <ul className="eco-recommendation-list">{recommendationOffers.map((offer) => {
            const quantity = Math.ceil(numberOfPeople / offer.serves);
            const store = stores.find((item) => item.id === offer.storeId);
            return <li key={offer.id}><span><b>{offer.title}</b><small>{offer.serves} personne(s) par offre complète · {store?.name || "Commerce local"}</small></span><strong>{quantity <= offerStock(offer) ? `${quantity} offre(s)` : `Stock limité : ${offerStock(offer)} offre(s)`}</strong></li>;
          })}</ul>
        ) : <p className="mute">Aucune offre disponible avec un nombre de personnes renseigné.</p>}
      </section>

      <section className="card eco-recommendations" aria-labelledby="recipe-heading">
        <div className="row"><div><p className="client-eyebrow">Cuisine anti-gaspi</p><h3 id="recipe-heading">Suggestions à partir des ingrédients disponibles</h3></div><span className="pill">Recettes prédéfinies · pas d’IA</span></div>
        <p className="mute">Les suggestions sont sélectionnées par correspondance simple avec les ingrédients des offres actives présentes dans ce navigateur.</p>
        {recipeSuggestions.length ? (
          <div className="eco-recipe-grid">{recipeSuggestions.map((recipe) => <article className="eco-recipe-card" key={recipe.title}><b>{recipe.title}</b><small>Ingrédients disponibles : {recipe.ingredients.join(", ")}</small><p>{recipe.description}</p></article>)}</div>
        ) : <p className="mute">Aucune recette prédéfinie ne correspond aux ingrédients des offres disponibles.</p>}
      </section>

      <div className="two" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))" }}>
        <section className="card impact-card" aria-labelledby="favorite-heading">
          <h3 id="favorite-heading">Vos bonnes habitudes</h3>
          {favoriteLabel ? <><p className="mute">Votre catégorie la plus choisie après retrait :</p><span className="impact-favorite">{favoriteLabel}</span></> : <p className="mute">Vos catégories préférées apparaîtront après vos premiers retraits.</p>}
        </section>
        <section className="card impact-card" aria-labelledby="estimate-heading">
          <h3 id="estimate-heading">Méthode de calcul</h3>
          <p className="mute" style={{ marginBottom: 0 }}>Les économies utilisent la différence entre prix normal et prix payé, uniquement après retrait. Le poids est une estimation de {KG_PAR_PRODUIT.toFixed(1).replace(".", ",")} kg par produit récupéré; les données préchargées sont fictives.</p>
        </section>
      </div>

      <section className="card impact-card" id="client-reservations" aria-labelledby="history-heading">
        <div className="row"><h3 id="history-heading">Historique de vos réservations</h3>{pending.length > 0 && <span className="pill">{reservedQuantity} produit(s) à retirer</span>}</div>
        {mine.length ? (
          <div className="impact-orders">{mine.map((order) => {
            const offer = offerFor(order);
            const store = offer && stores.find((item) => item.id === offer.storeId);
            const savings = order.status === "retiré" && offer ? Math.max(0, orderSavings(order, offer)) : 0;
            return (
              <div className="client-history-order" key={order.id}>
                <div><b>{offer?.title || "Offre indisponible"}</b>
                  <div className="client-history-order-meta">
                    <span>{store ? `${store.name} · ${store.city}` : "Commerce non disponible"}</span><span>{orderProductCount(order)} article(s)</span><span>Réservé le {formatDateTime(order.createdAt)}</span>
                    {order.code && <span className="client-history-order-code">Code de retrait : {order.code}</span>}{offer && <span>Total : {dt(orderPrice(order, offer))}</span>}
                    {savings > 0 && <span className="client-history-savings">Économie : {dt(savings)}</span>}{order.selectedItems?.length > 0 && <span>{order.selectedItems.map((item) => item.name).join(", ")}</span>}
                  </div>
                </div>
                <span className={`pill client-history-status ${order.status === "retiré" ? "g" : ""}`}>{order.status}</span>
              </div>
            );
          })}</div>
        ) : <p className="mute" style={{ marginBottom: 0 }}>Aucune réservation pour ce profil. Les économies sont calculées séparément pour chaque téléphone de client.</p>}
      </section>
      <section className="card client-profile-card" id="client-profile" aria-labelledby="client-profile-heading">
        <div className="row"><div><p className="client-eyebrow">Compte local</p><h3 id="client-profile-heading">Mon profil</h3></div><span className="pill">Démonstration</span></div>
        {user?.role === "client" ? (
          <div className="client-profile-details">
            <div><small>Nom</small><b>{user.firstName} {user.lastName}</b></div>
            <div><small>E-mail</small><b>{user.email}</b></div>
            <div><small>Téléphone</small><b>{user.phone}</b></div>
          </div>
        ) : <p className="mute">Connectez-vous avec un compte client de démonstration pour consulter les informations de votre profil.</p>}
        <p className="mute">Ces informations sont conservées uniquement dans ce navigateur; l’authentification simulée ne fournit pas de sécurité réelle.</p>
      </section>
    </main>
  );
}

/* ───────── Formulaire de publication partagé par les commerçants ───────── */
function PublishOfferForm({ store, offers, editingOffer, onPublish, onClose, onCancelEdit }) {
  const gs = store.kind === "grande_surface";
  const sid = store.id;
  const blank = { title: "", qty: 5, serves: "", normal: "", price: "", period: "night", pickup: "20:30", pickupInfo: "", extra: "", dlc: 1, image: "", contentsText: "", recipesText: "", ingredientsText: "", allergensText: "", expiryDate: "" };
  const formFromOffer = (offer) => ({
    title: offer.title,
    qty: offer.left,
    serves: offer.serves || "",
    normal: String(offer.normal),
    price: String(offer.price),
    period: offer.period || "night",
    pickup: offer.pickup || "20:30",
    pickupInfo: offer.pickupInfo || "",
    extra: offer.extra || "",
    dlc: /DLC aujourd'hui/i.test(offer.extra || "") ? 0 : /DLC dans 2 à 3 jours/i.test(offer.extra || "") ? 3 : 1,
    image: offer.image || "",
    contentsText: (offer.contents || []).map((item) => `${item.name}; ${item.price}; ${item.normal}`).join("\n"),
    recipesText: (offer.recipes || []).join("\n"),
    ingredientsText: (offer.ingredients || []).join("\n"),
    allergensText: (offer.allergens || []).join(", "),
    expiryDate: offer.expiryDate || "",
  });
  const [f, setF] = useState(() => editingOffer ? formFromOffer(editingOffer) : blank);
  const [editingId, setEditingId] = useState(editingOffer?.id ?? null);
  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState("status");
  const [photoMessage, setPhotoMessage] = useState("");
  const rate = f.dlc === 0 ? 0.7 : f.dlc === 1 ? 0.5 : 0.3;
  const price = f.period === "day" ? Number(f.normal) : Number(f.price);
  const set = (key) => (event) => setF((previous) => ({ ...previous, [key]: event.target.value }));
  const showError = (text) => {
    setMsg(text);
    setMsgType("error");
  };
  const handlePhoto = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showError("Choisissez un fichier image valide.");
      event.target.value = "";
      return;
    }
    if (file.size > 1_000_000) {
      showError("La photo doit faire 1 Mo maximum pour être enregistrée dans ce navigateur.");
      event.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") {
        showError("La photo n’a pas pu être lue. Réessayez avec un autre fichier.");
        return;
      }
      setF((previous) => ({ ...previous, image: reader.result }));
      setPhotoMessage("Photo chargée. Enregistrez l’offre pour conserver la modification.");
      setMsg("");
    };
    reader.onerror = () => showError("Impossible de lire la photo sélectionnée.");
    reader.onabort = () => showError("La lecture de la photo a été interrompue.");
    reader.readAsDataURL(file);
  };
  const save = () => {
    const normal = Number(f.normal);
    const qty = Number.parseInt(f.qty, 10);
    if (!f.title.trim() || !Number.isInteger(Number(f.serves)) || Number(f.serves) < 1
      || (!editingId && (!Number.isInteger(qty) || qty < 1))
      || !(normal > 0) || !(price > 0) || (f.period === "night" && price >= normal) || !f.pickup) {
      return showError(f.period === "day"
        ? "Indiquez le produit, une quantité entière positive, son prix normal, un retrait et un nombre de personnes valide."
        : "Vérifiez le produit, la quantité, le retrait et les prix : le prix réduit doit être inférieur au prix normal.");
    }
    const existingOffer = offers.find((offer) => offer.id === editingId);
    const contentLines = f.contentsText.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    const contents = contentLines.map((line, index) => {
      const parts = line.split(";").map((part) => part.trim());
      const [name, reducedText, normalText] = parts;
      const parsePrice = (value = "") => Number(value.replace(",", "."));
      const existingItem = existingOffer?.contents?.find((item) => item.name.toLocaleLowerCase("fr") === name.toLocaleLowerCase("fr"));
      return {
        id: existingItem?.id || `${Date.now()}-${index}`,
        name: parts.length === 3 ? name : "",
        price: parsePrice(reducedText),
        normal: parsePrice(normalText),
      };
    });
    if (contents.some((item) => !item.name || !(item.price > 0) || !(item.normal > 0)
      || (f.period === "day" ? item.price !== item.normal : item.normal <= item.price))) {
      return showError(f.period === "day"
        ? "Pour une offre du jour, chaque ligne doit suivre « Produit ; prix normal ; prix normal »."
        : "Vérifiez le contenu : chaque ligne doit suivre « Produit ; prix réduit ; prix normal ».");
    }
    if (contents.length && (Math.abs(contents.reduce((sum, item) => sum + item.price, 0) - price) > 0.01
      || Math.abs(contents.reduce((sum, item) => sum + item.normal, 0) - normal) > 0.01)) {
      return showError("La somme des prix des produits doit correspondre au prix normal et au prix réduit de l’offre.");
    }
    const recipes = f.recipesText.split(/\r?\n/).map((recipe) => recipe.trim()).filter(Boolean);
    const ingredients = f.ingredientsText.split(/\r?\n/).map((item) => item.trim()).filter(Boolean);
    const allergens = f.allergensText.split(/[,\r\n;]/).map((item) => item.trim()).filter(Boolean);
    let itemStocks;
    let left = existingOffer ? existingOffer.left : qty;
    if (existingOffer && contents.length) {
      itemStocks = Object.fromEntries(contents.map((item) => {
        const previousItem = existingOffer.contents?.find((candidate) => candidate.id === item.id);
        return [item.id, previousItem ? contentStock(existingOffer, previousItem) : 0];
      }));
      left = Math.max(0, ...Object.values(itemStocks));
    } else if (existingOffer?.contents?.length) {
      left = 0;
    }
    const baseExtra = gs ? f.extra.replace(/\s*[·]\s*DLC.*$/i, "").trim() : f.extra.trim();
    const offer = {
      ...(existingOffer || {}),
      storeId: sid,
      kind: gs ? "produit" : "plat",
      title: f.title.trim(),
      qty: existingOffer ? existingOffer.qty : qty,
      left,
      serves: Number(f.serves),
      normal,
      price,
      period: f.period,
      ...(f.period === "night" ? { expiresAt: (() => {
        const midnight = new Date();
        midnight.setHours(24, 0, 0, 0);
        return midnight.toISOString();
      })() } : { expiresAt: undefined }),
      ...(contents.length ? { contents, itemStocks, selectable: contents.length > 1 } : { contents: undefined, itemStocks: undefined }),
      recipes,
      ingredients,
      allergens,
      expiryDate: f.expiryDate,
      pickup: f.pickup,
      pickupInfo: f.pickupInfo.trim(),
      dist: existingOffer?.dist ?? 1 + (sid % 4),
      image: f.image.trim() || (gs ? FOOD_IMAGES.groceries : FOOD_IMAGES.meal),
      extra: gs && f.period === "night"
        ? `${baseExtra || "Rayon général"} · DLC ${f.dlc === 0 ? "aujourd'hui" : f.dlc === 1 ? "demain" : "dans 2 à 3 jours"}`
        : f.extra.trim(),
    };
    const result = onPublish(offer, editingId ?? undefined);
    if (!result.ok) return showError(result.error);
    setPhotoMessage("");
    if (editingId) {
      setMsg("Offre modifiée et enregistrée.");
    } else {
      setF(blank);
      setMsg("Offre publiée et enregistrée. Elle est maintenant visible dans l’espace client.");
    }
    setMsgType("status");
  };
  const cancelEdit = () => {
    setEditingId(null);
    setF(blank);
    setMsg("");
    setPhotoMessage("");
    onCancelEdit();
  };
  return (
    <section className="card merchant-offer-form" aria-labelledby="merchant-offer-form-heading">
      <div className="row">
        <div>
          <p className="merchant-eyebrow">{editingId ? "Modification" : "Nouvelle offre"}</p>
          <h3 id="merchant-offer-form-heading">{editingId ? `Modifier : ${f.title}` : `Publier une offre · ${store.name}`}</h3>
        </div>
        <div className="row">
          {editingId && <button className="btn ghost sm" type="button" onClick={cancelEdit}>Annuler la modification</button>}
          <button className="btn ghost sm" type="button" onClick={onClose}>Fermer</button>
        </div>
      </div>
      <form onSubmit={(event) => { event.preventDefault(); save(); }}>
        <div className="merchant-form-grid">
          <div>
            <label htmlFor="ti">{gs ? "Produit (nom et marque)" : "Plat ou pâtisserie"}</label>
            <input id="ti" value={f.title} onChange={set("title")} placeholder={gs ? "Yaourts nature x6" : "Couscous à l'agneau (portion)"} required />
            <label htmlFor="im">Image de l'offre (URL, facultative)</label>
            <input id="im" type="url" value={f.image.startsWith("data:") ? "" : f.image} onChange={set("image")} placeholder="https://..." />
            <label htmlFor="offer-photo">Importer une photo depuis l’ordinateur</label>
            <input id="offer-photo" type="file" accept="image/*" onChange={handlePhoto} />
            <p className="mute">Image intégrée au stockage local (maximum 1 Mo). Vous pouvez aussi saisir une URL déjà disponible.</p>
            {f.image && <img className="merchant-photo-preview" src={f.image} alt={`Aperçu de ${f.title || "la photo de l’offre"}`} />}
            {photoMessage && <p className="mute" role="status">{photoMessage}</p>}
          </div>
          <div>
            <label htmlFor="period">Type d’offre</label>
            <select id="period" value={f.period} onChange={(event) => setF((previous) => ({ ...previous, period: event.target.value, price: "", pickup: event.target.value === "day" ? "12:00" : "20:30" }))}>
              <option value="day">Offre du jour · publiée le matin · prix normal</option>
              <option value="night">Offre de nuit · prix réduit · jusqu’à minuit</option>
            </select>
            <div className="two">
              {!editingId && <div><label htmlFor="qt">Quantité initiale</label><input id="qt" type="number" min="1" step="1" value={f.qty} onChange={set("qty")} required /></div>}
              {editingId && <p className="mute merchant-form-hint">Le stock restant se gère depuis la fiche de l’offre.</p>}
              <div>
                <label htmlFor="serves">Nombre de personnes servies *</label>
                <input id="serves" type="number" min="1" step="1" required value={f.serves} onChange={set("serves")} placeholder="Ex. 2 personnes" />
              </div>
              <div><label htmlFor="pk">Heure limite de retrait</label><input id="pk" type="time" value={f.pickup} onChange={set("pickup")} required /></div>
              <div><label htmlFor="no">Prix normal (DT)</label><input id="no" type="number" min="0.1" step="0.1" value={f.normal} onChange={set("normal")} required /></div>
              <div><label htmlFor="pr">{f.period === "day" ? "Prix de vente (DT)" : "Prix réduit (DT)"}</label><input id="pr" type="number" min="0.1" step="0.1" value={f.period === "day" ? f.normal : f.price} onChange={set("price")} readOnly={f.period === "day"} required /></div>
            </div>
            {f.period === "night" && gs ? (
              <>
                <label htmlFor="dl">Date limite estimée (DLC)</label>
                <select id="dl" value={f.dlc} onChange={(event) => setF((previous) => ({ ...previous, dlc: Number(event.target.value) }))}><option value={0}>Aujourd'hui</option><option value={1}>Demain</option><option value={3}>Dans 2 à 3 jours</option></select>
                <label htmlFor="ra">Rayon ou description</label>
                <input id="ra" value={f.extra} onChange={set("extra")} placeholder="Rayon frais, boulangerie…" />
                {Number(f.normal) > 0 && <p className="mute">Remise suggérée : -{rate * 100} % soit {dt(Number(f.normal) * (1 - rate))}{" "}
                  <button className="btn ghost sm" type="button" onClick={() => setF((previous) => ({ ...previous, price: (Number(previous.normal) * (1 - rate)).toFixed(1) }))}>Appliquer</button></p>}
              </>
            ) : gs ? (
              <p className="mute">Offre du jour : prix normal, publiée le matin.</p>
            ) : (
              <>
                <label htmlFor="al">Description complémentaire</label>
                <input id="al" value={f.extra} onChange={set("extra")} placeholder={f.period === "day" ? "Préparé ce matin…" : "Précision sur le plat…"} />
              </>
            )}
            <label htmlFor="pickup-info">Modalités de retrait</label>
            <textarea id="pickup-info" value={f.pickupInfo} onChange={set("pickupInfo")} placeholder={store.pickupInfo || "Ex. Retrait à l'accueil, apporter un sac…"} />
          </div>
        </div>
        <div className="merchant-form-grid">
          <div>
            <label htmlFor="ingredients">Ingrédients (un par ligne, facultatif)</label>
            <textarea id="ingredients" value={f.ingredientsText} onChange={set("ingredientsText")} placeholder={"Farine\nBeurre\nPommes"} />
            <label htmlFor="allergens">Allergènes (facultatif, séparés par des virgules)</label>
            <input id="allergens" value={f.allergensText} onChange={set("allergensText")} placeholder="Gluten, lait, fruits à coque…" />
            <label htmlFor="expiry-date">Date limite exacte (DLC/DDM, facultative)</label>
            <input id="expiry-date" type="date" value={f.expiryDate} onChange={set("expiryDate")} />
          </div>
          <div>
            <label htmlFor="contents">Contenu du panier (facultatif)</label>
            <textarea id="contents" value={f.contentsText} onChange={set("contentsText")} placeholder={f.period === "day"
              ? "Un produit par ligne : nom ; prix normal ; prix normal\nPommes ; 3 ; 3\nOranges ; 4 ; 4"
              : "Un produit par ligne : nom ; prix réduit ; prix normal\nPommes ; 1,5 ; 3\nOranges ; 2 ; 4"} />
            <p className="mute">Les prix des produits doivent correspondre aux totaux de l’offre. Les stocks des articles existants sont conservés pendant la modification; les nouveaux articles démarrent à zéro.</p>
            <label htmlFor="recipes">Idées de recettes (facultatif, une par ligne)</label>
            <textarea id="recipes" value={f.recipesText} onChange={set("recipesText")} placeholder={"Salade de fruits avec les produits du panier.\nSmoothie avec les fruits bien mûrs."} />
          </div>
        </div>
        {msg && <p className={msgType === "error" ? "storage-warning" : "ok"} role={msgType === "error" ? "alert" : "status"}>{msg}</p>}
        <button className="btn" type="submit">{editingId ? "Enregistrer les modifications" : "Publier l’offre"}</button>
      </form>
    </section>
  );
}

function MerchantProfileForm({ store, stores, onSave, onCreated = () => {} }) {
  const fieldId = (name) => `merchant-profile-${store.id ?? "new"}-${name}`;
  const [form, setForm] = useState(() => ({
    name: store.name || "",
    address: store.address || "",
    area: store.area || "",
    city: store.city || "",
    phone: store.phone || "",
    kind: store.kind || "restaurant",
    hours: store.hours || "",
    pickupInfo: store.pickupInfo || "",
  }));
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("status");
  const set = (key) => (event) => setForm((previous) => ({ ...previous, [key]: event.target.value }));
  const save = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.address.trim() || !form.city.trim() || !form.hours.trim()
      || form.phone.replace(/\D/g, "").length < 8) {
      setMessageType("error");
      setMessage("Renseignez le nom, l’adresse, la ville, les horaires et un téléphone valide (au moins 8 chiffres).");
      return;
    }
    const updatedStore = {
      ...store,
      ...form,
      id: store.id ?? Date.now(),
      name: form.name.trim(),
      address: form.address.trim(),
      area: form.area.trim(),
      city: form.city.trim(),
      phone: form.phone.trim(),
      hours: form.hours.trim(),
      pickupInfo: form.pickupInfo.trim(),
      active: store.active ?? true,
      verified: store.verified ?? false,
    };
    const nextStores = store.id === undefined
      ? [...stores, updatedStore]
      : stores.map((candidate) => candidate.id === store.id ? updatedStore : candidate);
    const result = onSave(nextStores);
    setMessageType(result.ok ? "status" : "error");
    setMessage(result.ok ? (store.id === undefined ? "Profil créé dans ce navigateur." : "Profil enregistré dans ce navigateur.") : result.error);
    if (result.ok && store.id === undefined) onCreated(updatedStore.id);
  };
  return (
    <form className="merchant-profile-form" onSubmit={save}>
      <div className="merchant-form-grid">
        <div>
          <label htmlFor={fieldId("name")}>Nom du commerce *</label><input id={fieldId("name")} value={form.name} onChange={set("name")} required />
          <label htmlFor={fieldId("address")}>Adresse *</label><input id={fieldId("address")} value={form.address} onChange={set("address")} required placeholder="Numéro et nom de rue" />
          <div className="two">
            <div><label htmlFor={fieldId("area")}>Quartier</label><input id={fieldId("area")} value={form.area} onChange={set("area")} /></div>
            <div><label htmlFor={fieldId("city")}>Ville *</label><input id={fieldId("city")} value={form.city} onChange={set("city")} required /></div>
          </div>
        </div>
        <div>
          <label htmlFor={fieldId("phone")}>Téléphone *</label><input id={fieldId("phone")} type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} required />
          <label htmlFor={fieldId("kind")}>Catégorie du commerce *</label>
          <select id={fieldId("kind")} value={form.kind} onChange={set("kind")}>{Object.entries(KIND).map(([key, label]) => <option key={key} value={key}>{label}</option>)}</select>
          <label htmlFor={fieldId("hours")}>Horaires d’ouverture *</label><textarea id={fieldId("hours")} value={form.hours} onChange={set("hours")} required placeholder="Ex. Lun–sam : 08:00–18:00" />
          <label htmlFor={fieldId("pickup")}>Modalités habituelles de retrait</label><textarea id={fieldId("pickup")} value={form.pickupInfo} onChange={set("pickupInfo")} placeholder="Ex. Retrait à l’accueil, sonner à l’entrée…" />
        </div>
      </div>
      {message && <p className={messageType === "error" ? "storage-warning" : "ok"} role={messageType === "error" ? "alert" : "status"}>{message}</p>}
      <button className="btn" type="submit">Enregistrer le profil</button>
      <p className="mute merchant-demo-caption">Profil de démonstration, conservé uniquement dans le stockage local de ce navigateur.</p>
    </form>
  );
}

function OfferStockEditor({ offer, onSave }) {
  const [stock, setStock] = useState(() => hasProductChoices(offer)
    ? Object.fromEntries(offer.contents.map((item) => [item.id, contentStock(offer, item)]))
    : { offer: offer.left });
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("status");
  const save = () => {
    const values = hasProductChoices(offer) ? Object.values(stock) : [stock.offer];
    if (values.some((value) => !Number.isInteger(Number(value)) || Number(value) < 0)) {
      setMessageType("error");
      setMessage("Le stock doit être un nombre entier positif ou nul.");
      return;
    }
    const itemStocks = hasProductChoices(offer)
      ? Object.fromEntries(offer.contents.map((item) => [item.id, Number(stock[item.id])]))
      : undefined;
    const left = hasProductChoices(offer) ? Math.max(0, ...Object.values(itemStocks)) : Number(stock.offer);
    const result = onSave(offer.id, { left, qty: Math.max(offer.qty, left), itemStocks });
    setMessageType(result.ok ? "status" : "error");
    setMessage(result.ok ? "Stock enregistré." : result.error);
  };
  return (
    <details className="merchant-stock-editor">
      <summary>Gérer les quantités disponibles</summary>
      <div className="merchant-stock-fields">
        {hasProductChoices(offer) ? offer.contents.map((item) => (
          <label key={item.id}>{item.name}<input type="number" min="0" step="1" value={stock[item.id] ?? 0} onChange={(event) => setStock((previous) => ({ ...previous, [item.id]: event.target.value }))} /></label>
        )) : (
          <label>Stock disponible<input type="number" min="0" step="1" value={stock.offer ?? 0} onChange={(event) => setStock({ offer: event.target.value })} /></label>
        )}
      </div>
      {message && <p className={messageType === "error" ? "storage-warning" : "mute"} role={messageType === "error" ? "alert" : "status"}>{message}</p>}
      <button className="btn ghost sm" type="button" onClick={save}>Enregistrer le stock</button>
    </details>
  );
}

/* ───────── Interface 4 : manager d'un point de vente ───────── */
function Manager({ stores, offers, orders, onPickup, onUpdateOrder, onPublish, onUpdateOffer, onRemove, onSaveStores }) {
  const [sid, setSid] = useState(stores[0]?.id ?? 0);
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");
  const [msgType, setMsgType] = useState("status");
  const [showPublishForm, setShowPublishForm] = useState(false);
  const [editingOffer, setEditingOffer] = useState(null);
  const [creatingStore, setCreatingStore] = useState(false);
  const [merchantMessage, setMerchantMessage] = useState("");
  const [offerMessage, setOfferMessage] = useState("");
  const [offerMessageType, setOfferMessageType] = useState("status");
  const [confirmRemoveId, setConfirmRemoveId] = useState(null);
  const [pendingOrderAction, setPendingOrderAction] = useState(null);
  const selectedStore = stores.find((store) => store.id === sid) || stores[0];
  if (!selectedStore) return <div className="page"><p className="mute">Aucun point de vente n’est disponible.</p></div>;
  const myOffers = offers.filter((o) => o.storeId === sid);
  const my = orders.filter((o) => myOffers.some((x) => x.id === o.offerId));
  const offerFor = (order) => myOffers.find((offer) => offer.id === order.offerId);
  const price = (o) => orderPrice(o, offerFor(o));
  const done = my.filter((o) => o.status === "retiré");
  const pending = my.filter((o) => ["réservé", "accepté"].includes(o.status));
  const soldQuantity = done.reduce((sum, order) => sum + orderProductCount(order), 0);
  const pendingQuantity = pending.reduce((sum, order) => sum + orderProductCount(order), 0);
  const availableQuantity = myOffers.reduce((sum, offer) => sum + (hasProductChoices(offer)
    ? offer.contents.reduce((itemTotal, item) => itemTotal + contentStock(offer, item), 0)
    : offer.left), 0);
  const publishedQuantity = myOffers.reduce((sum, offer) => sum + offer.qty * (hasProductChoices(offer) ? offer.contents.length : 1), 0);
  const merchantContribution = publishedQuantity ? Math.min(100, Math.round((soldQuantity / publishedQuantity) * 100)) : 0;
  const revenue = done.reduce((sum, order) => sum + price(order), 0);
  const estimatedRevenue = my.filter((order) => !["refusé", "annulé"].includes(order.status)).reduce((sum, order) => sum + price(order), 0);
  const customerSavings = done.reduce((sum, order) => {
    const offer = offerFor(order);
    return sum + (offer ? orderSavings(order, offer) : 0);
  }, 0);
  const activeOfferCount = myOffers.filter((offer) => !offer.archived && offer.moderationStatus !== "rejected" && offerStock(offer) > 0
    && !(offer.period === "night" && offer.expiresAt && MANAGER_NOW >= Date.parse(offer.expiresAt))).length;
  const averageDiscount = myOffers.length
    ? Math.round(myOffers.reduce((sum, offer) => sum + ((offer.normal - offer.price) / offer.normal) * 100, 0) / myOffers.length)
    : 0;
  const trackedQuantity = soldQuantity + pendingQuantity + availableQuantity;
  const progress = (quantity) => trackedQuantity ? Math.round((quantity / trackedQuantity) * 100) : 0;
  const salesDays = MANAGER_SALES_DAYS;
  const salesByDay = new Map(salesDays.map(({ key }) => [key, 0]));
  let hasDatedSales = false;
  done.forEach((order) => {
    const rawDate = order.pickedUpAt || order.createdAt;
    const date = rawDate ? new Date(rawDate) : null;
    if (!date || Number.isNaN(date.getTime())) return;
    hasDatedSales = true;
    const key = MANAGER_DATE_KEY(date);
    if (salesByDay.has(key)) salesByDay.set(key, salesByDay.get(key) + price(order));
  });
  const sales = salesDays.map((day) => ({ ...day, amount: salesByDay.get(day.key) }));
  const maxSales = Math.max(1, ...sales.map((day) => day.amount));
  const productStats = myOffers.map((offer) => {
    const offerOrders = my.filter((order) => order.offerId === offer.id);
    const collected = offerOrders.filter((order) => order.status === "retiré").reduce((sum, order) => sum + orderProductCount(order), 0);
    const reserved = offerOrders.filter((order) => ["réservé", "accepté"].includes(order.status)).reduce((sum, order) => sum + orderProductCount(order), 0);
    const sales = offerOrders.filter((order) => order.status === "retiré").reduce((sum, order) => sum + price(order), 0);
    const available = hasProductChoices(offer)
      ? offer.contents.reduce((sum, item) => sum + contentStock(offer, item), 0)
      : offer.left;
    return { ...offer, qty: offer.qty * (hasProductChoices(offer) ? offer.contents.length : 1), left: available, collected, reserved, sales, discount: Math.round(((offer.normal - offer.price) / offer.normal) * 100) };
  });
  const verify = () => {
    const o = my.find((x) => x.code === code.trim() && ["réservé", "accepté"].includes(x.status));
    if (!o) {
      setMsgType("error");
      return setMsg("Code introuvable ou déjà utilisé pour ce point de vente.");
    }
    const result = onPickup(o.id);
    if (!result.ok) {
      setMsgType("error");
      return setMsg(result.error);
    }
    setMsgType("status");
    setMsg(`Retrait validé pour ${o.name} : encaisser ${dt(price(o))} en espèces.`);
    setCode("");
  };
  const changeOrderStatus = (order, status) => {
    const result = onUpdateOrder(order.id, status);
    if (!result.ok) {
      setMsgType("error");
      setMsg(result.error);
      return;
    }
    setMsgType("status");
    setMsg(status === "accepté"
      ? `Réservation de ${order.name} acceptée.`
      : status === "refusé"
        ? `Réservation de ${order.name} refusée; le stock a été remis en vente.`
        : status === "annulé"
          ? `Réservation de ${order.name} annulée; le stock a été remis en vente.`
          : `Retrait validé pour ${order.name}.`);
    setPendingOrderAction(null);
  };
  const removeOffer = (offer) => {
    const result = onRemove(offer.id);
    if (!result.ok) {
      setOfferMessageType("error");
      setOfferMessage(result.error);
      return;
    }
    setConfirmRemoveId(null);
    setOfferMessageType("status");
    setOfferMessage(orders.some((order) => order.offerId === offer.id)
      ? "Offre retirée de la vente; son historique est conservé."
      : "Offre supprimée.");
  };
  const saveOfferStock = (offerId, changes) => {
    const result = onUpdateOffer(offerId, changes);
    setOfferMessageType(result.ok ? "status" : "error");
    setOfferMessage(result.ok ? "Stock enregistré." : result.error);
    return result;
  };
  const storeStatus = (status) => status === "retiré" || status === "accepté" ? "g" : ["refusé", "annulé"].includes(status) ? "r" : "";
  return (
    <main className="page merchant-page" aria-label="Espace commerçant">
      <section className="merchant-dashboard-heading" id="merchant-dashboard">
        <div>
          <p className="merchant-eyebrow">Espace commerçant · démonstration locale</p>
          <h2>{selectedStore.name}</h2>
          <p className="mute">Gérez vos offres, votre stock et les réservations du point de vente sélectionné.</p>
        </div>
        <div className="merchant-store-controls">
          <label htmlFor="merchant-store-select">Point de vente de démonstration</label>
          <select id="merchant-store-select" aria-label="Point de vente" value={sid} onChange={(event) => {
            setSid(Number(event.target.value));
            setShowPublishForm(false);
            setEditingOffer(null);
            setCreatingStore(false);
            setMerchantMessage("");
            setMsg("");
            setMsgType("status");
            setOfferMessage("");
          }}>{stores.map((store) => <option key={store.id} value={store.id}>{store.name}</option>)}</select>
          <button id="merchant-add-offer" className="btn" type="button" onClick={() => {
            setEditingOffer(null);
            setShowPublishForm((visible) => !visible);
          }}>{showPublishForm && !editingOffer ? "Fermer le formulaire" : "Ajouter une offre"}</button>
          <button className="btn ghost" type="button" disabled={creatingStore} onClick={() => {
            setCreatingStore(true);
            setMerchantMessage("");
          }}>Créer un profil</button>
        </div>
      </section>
      {merchantMessage && <p className="ok merchant-profile-notice" role="status">{merchantMessage}</p>}

      <section className="grid merchant-dashboard-kpis" id="merchant-statistics" aria-label="Indicateurs du commerce">
        <div className="kpi"><b>{activeOfferCount}</b><span>offres actives</span></div>
        <div className="kpi"><b>{pending.length}</b><span>réservations à traiter</span></div>
        <div className="kpi"><b>{dt(estimatedRevenue)}</b><span>revenu estimé (commandes non annulées)</span><small>Dont {dt(revenue)} encaissés après retrait</small></div>
        <div className="kpi"><b>{soldQuantity}</b><span>produits remis aux clients</span></div>
        <div className="kpi"><b>{dt(customerSavings)}</b><span>économies des clients après retrait</span></div>
        <div className="kpi"><b>{averageDiscount} %</b><span>remise moyenne des offres</span></div>
      </section>

      <section className="card merchant-sales-card" id="merchant-revenue" aria-labelledby="merchant-sales-heading">
        <div className="row">
          <div>
            <h3 id="merchant-sales-heading">Ventes encaissées · 7 derniers jours</h3>
            <p className="mute">Calculées à partir des retraits datés et validés, sans données inventées.</p>
          </div>
          <span className="pill">Paiement simulé en espèces</span>
        </div>
        {hasDatedSales ? (
          <div className="merchant-sales-bars" role="img" aria-label="Revenus journaliers issus des retraits validés">
            {sales.map((day) => (
              <div className="merchant-sales-day" key={day.key} title={`${day.label} : ${dt(day.amount)}`}>
                <span>{dt(day.amount)}</span>
                <i style={{ height: `${day.amount ? Math.max(8, (day.amount / maxSales) * 100) : 3}px` }} />
                <small>{day.label}</small>
              </div>
            ))}
          </div>
        ) : (
          <p className="merchant-chart-empty" role="status">Aucune vente datée disponible. Les réservations fictives préchargées n’ont pas d’historique journalier; le graphique se remplira après les retraits enregistrés.</p>
        )}
      </section>

      <section className="card merchant-profile-card" id="merchant-store">
        <details>
          <summary><span>Profil du commerçant</span><small>Nom, adresse, téléphone, catégorie et horaires</small></summary>
          <MerchantProfileForm key={selectedStore.id} store={selectedStore} stores={stores} onSave={onSaveStores} />
        </details>
      </section>
      <section className="card merchant-settings-card" id="merchant-settings">
        <p className="client-eyebrow">Compte local</p>
        <h3>Paramètres de démonstration</h3>
        <p className="mute">Les horaires et modalités de retrait se règlent dans le profil du commerce. Les offres, stocks et réservations sont conservés dans le stockage local de ce navigateur; aucun service distant n’est connecté.</p>
      </section>
      {creatingStore && (
        <section className="card merchant-profile-card" aria-labelledby="merchant-new-profile-heading">
          <div className="row">
            <h3 id="merchant-new-profile-heading">Créer un profil commerçant</h3>
            <button className="btn ghost sm" type="button" onClick={() => setCreatingStore(false)}>Annuler</button>
          </div>
          <MerchantProfileForm
            key="new-merchant-profile"
            store={{ name: "", address: "", area: "", city: "", phone: "", kind: "restaurant", hours: "", pickupInfo: "", active: true, verified: false }}
            stores={stores}
            onSave={onSaveStores}
            onCreated={(id) => {
              setSid(id);
              setCreatingStore(false);
              setMerchantMessage("Profil commerçant créé et enregistré localement.");
            }}
          />
        </section>
      )}

      {showPublishForm && (
        <PublishOfferForm
          key={`${selectedStore.id}-${editingOffer?.id ?? "nouvelle"}`}
          store={selectedStore}
          offers={offers}
          editingOffer={editingOffer}
          onPublish={onPublish}
          onClose={() => { setShowPublishForm(false); setEditingOffer(null); }}
          onCancelEdit={() => { setEditingOffer(null); }}
        />
      )}

      <section className="card merchant-offers-section" id="merchant-offers" aria-labelledby="merchant-offers-heading">
        <div className="row merchant-section-heading">
          <div>
            <h3 id="merchant-offers-heading">Gestion des offres</h3>
            <p className="mute">Les modifications enregistrées apparaissent immédiatement dans l’espace client.</p>
          </div>
          <span className="pill">{activeOfferCount} active{activeOfferCount === 1 ? "" : "s"}</span>
        </div>
        {offerMessage && <p className={offerMessageType === "error" ? "storage-warning" : "ok"} role={offerMessageType === "error" ? "alert" : "status"}>{offerMessage}</p>}
        {myOffers.length ? (
          <div className="merchant-offer-list">
            {myOffers.map((offer) => {
              const hasOrders = orders.some((order) => order.offerId === offer.id);
              const componentStock = hasProductChoices(offer)
                ? offer.contents.reduce((sum, item) => sum + contentStock(offer, item), 0)
                : offer.left;
              const active = !offer.archived && offer.moderationStatus !== "rejected" && offerStock(offer) > 0
                && !(offer.period === "night" && offer.expiresAt && MANAGER_NOW >= Date.parse(offer.expiresAt));
              const offerStatus = offer.archived ? "Retirée de la vente" : offer.moderationStatus === "rejected" ? "Refusée par l’administration" : active ? "Active" : "Épuisée";
              return (
                <article className="merchant-offer-card" key={offer.id}>
                  <div className="merchant-offer-main">
                    <img src={offer.image || (offer.kind === "plat" ? FOOD_IMAGES.meal : FOOD_IMAGES.groceries)} alt="" />
                    <div className="merchant-offer-copy">
                      <div className="row">
                        <h4>{offer.title}</h4>
                        <span className={`pill ${active ? "g" : "r"}`}>{offerStatus}</span>
                      </div>
                      <p className="mute">{offer.period === "day" ? "Offre du jour" : "Offre de nuit"} · {dt(offer.price)} · retrait avant {offer.pickup || "horaire non défini"}</p>
                      <p className="merchant-stock-summary">{componentStock} unité(s) en stock · {hasProductChoices(offer) ? "stock par article" : `${offer.qty} quantité(s) publiée(s)`}{offer.pickupInfo && ` · ${offer.pickupInfo}`}</p>
                    </div>
                  </div>
                  <div className="merchant-offer-actions">
                    <button className="btn ghost sm" type="button" onClick={() => {
                      setEditingOffer(offer);
                      setShowPublishForm(true);
                      setOfferMessage("");
                    }}>Modifier</button>
                    {confirmRemoveId === offer.id ? (
                      <div className="merchant-confirm-action">
                        <span>{hasOrders ? "Retirer cette offre de la vente ?" : "Supprimer cette offre ?"}</span>
                        <button className="btn bad sm" type="button" onClick={() => removeOffer(offer)}>Confirmer</button>
                        <button className="btn ghost sm" type="button" onClick={() => setConfirmRemoveId(null)}>Garder</button>
                      </div>
                    ) : (
                      <button className="btn bad sm" type="button" onClick={() => setConfirmRemoveId(offer.id)}>{hasOrders ? "Retirer de la vente" : "Supprimer"}</button>
                    )}
                  </div>
                  <OfferStockEditor key={`${offer.id}-${offer.left}-${JSON.stringify(offer.itemStocks || {})}`} offer={offer} onSave={saveOfferStock} />
                </article>
              );
            })}
          </div>
        ) : (
          <p className="mute">Aucune offre pour ce point de vente. Ajoutez-en une pour la rendre visible dans l’espace client.</p>
        )}
      </section>

      <ContributionCard
        title="Contribution du commerce contre le gaspillage"
        percentage={merchantContribution}
        description={`${soldQuantity} produit(s) récupéré(s) sur ${publishedQuantity} publié(s) pour ce point de vente.`}
        encouragement={merchantContribution >= 100
          ? "Bravo, tout le surplus publié a été récupéré !"
          : merchantContribution > 0
            ? "Continuez, chaque retrait validé réduit le gaspillage !"
            : "Validez les retraits pour suivre votre contribution anti-gaspi."}
      />
      <div className="two merchant-activity-grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))" }}>
        <div className="card" id="merchant-stock">
          <b>État des surplus</b>
          <div className="surplus-row"><span>Retirés</span><div className="surplus-track" role="progressbar" aria-label="Produits retirés" aria-valuenow={progress(soldQuantity)} aria-valuemin="0" aria-valuemax="100"><i style={{ width: `${progress(soldQuantity)}%` }} /></div><b>{soldQuantity}</b></div>
          <div className="surplus-row pending"><span>À retirer</span><div className="surplus-track" role="progressbar" aria-label="Produits à retirer" aria-valuenow={progress(pendingQuantity)} aria-valuemin="0" aria-valuemax="100"><i style={{ width: `${progress(pendingQuantity)}%` }} /></div><b>{pendingQuantity}</b></div>
          <div className="surplus-row available"><span>Disponibles</span><div className="surplus-track" role="progressbar" aria-label="Produits disponibles" aria-valuenow={progress(availableQuantity)} aria-valuemin="0" aria-valuemax="100"><i style={{ width: `${progress(availableQuantity)}%` }} /></div><b>{availableQuantity}</b></div>
          <div className="merchant-summary"><div><span>Quantité publiée</span><b>{publishedQuantity} produits</b></div><div><span>Impact estimé</span><b>{(soldQuantity * KG_PAR_PRODUIT).toFixed(1).replace(".", ",")} kg sauvés</b></div></div>
        </div>
        <div className="card">
          <b>Activité commerciale</b>
          <div className="merchant-summary" style={{ borderTop: 0 }}>
            <div><span>Offres publiées</span><b>{myOffers.length}</b></div>
            <div><span>Commandes reçues</span><b>{my.length}</b></div>
            <div><span>Retraits validés</span><b>{done.length}</b></div>
            <div><span>Panier moyen encaissé</span><b>{done.length ? dt(revenue / done.length) : dt(0)}</b></div>
          </div>
          <p className="mute" style={{ marginBottom: 0 }}>Les chiffres sont calculés pour le point de vente sélectionné.</p>
        </div>
      </div>
      <div className="card scroll">
        <b>Performance des offres</b>
        <table><thead><tr><th>Offre</th><th>Publié</th><th>Retiré</th><th>À retirer</th><th>Stock</th><th>Ventes</th><th>Remise</th></tr></thead>
          <tbody>{productStats.map((offer) => (<tr key={offer.id}><td>{offer.title}</td><td>{offer.qty}</td><td>{offer.collected}</td><td>{offer.reserved}</td><td>{offer.left}</td><td>{dt(offer.sales)}</td><td><span className="pill g">-{offer.discount} %</span></td></tr>))}</tbody></table>
        {myOffers.length === 0 && <p className="mute">Aucune offre publiée pour ce point de vente.</p>}
      </div>
      <div className="card"><b>Valider un retrait</b>
        <div className="row" style={{ marginTop: 8 }}>
          <input aria-label="Code de retrait" style={{ flex: 1 }} inputMode="numeric" maxLength={4} placeholder="Code à 4 chiffres" value={code} onChange={(e) => setCode(e.target.value)} />
          <button className="btn alt" onClick={verify}>Valider</button></div>
        {msg && <p className={msgType === "error" ? "storage-warning" : "ok"} role={msgType === "error" ? "alert" : "status"}>{msg}</p>}
      </div>
      <div className="card scroll merchant-reservations" id="merchant-reservations"><div className="row"><b>Réservations</b><span className="pill">{my.length} au total</span></div>
        <table><thead><tr><th>Client</th><th>Téléphone</th><th>Offre</th><th>Qté</th><th>Code</th><th>Statut</th><th>Actions</th></tr></thead>
          <tbody>{my.map((order) => {
            const processable = ["réservé", "accepté"].includes(order.status);
            return (
              <tr key={order.id}>
                <td>{order.name}</td>
                <td>{order.phone}</td>
                <td>{offerFor(order)?.title || "Offre indisponible"}{order.selectedItems?.length > 0 && <small style={{ display: "block", color: "var(--mute)" }}>{order.selectedItems.map((item) => item.name).join(", ")}</small>}</td>
                <td>{orderProductCount(order)}</td>
                <td>{order.code || "—"}</td>
                <td><span className={`pill ${storeStatus(order.status)}`}>{order.status}</span></td>
                <td>
                  <div className="merchant-order-actions">
                    {order.status === "réservé" && <button className="btn sm" type="button" onClick={() => changeOrderStatus(order, "accepté")}>Accepter</button>}
                    {processable && <button className="btn ghost sm" type="button" onClick={() => setPendingOrderAction({ orderId: order.id, status: "refusé" })}>Refuser</button>}
                    {processable && <button className="btn alt sm" type="button" onClick={() => changeOrderStatus(order, "retiré")}>Marquer retirée</button>}
                    {processable && <button className="btn bad sm" type="button" onClick={() => setPendingOrderAction({ orderId: order.id, status: "annulé" })}>Annuler</button>}
                    {pendingOrderAction?.orderId === order.id && (
                      <div className="merchant-confirm-action" role="group" aria-label="Confirmer l’action sur la réservation">
                        <span>Confirmer : {pendingOrderAction.status} ?</span>
                        <button className="btn bad sm" type="button" onClick={() => changeOrderStatus(order, pendingOrderAction.status)}>Confirmer</button>
                        <button className="btn ghost sm" type="button" onClick={() => setPendingOrderAction(null)}>Garder</button>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}</tbody></table>
        {my.length === 0 && <p className="mute">Aucune réservation pour ce point de vente.</p>}
      </div>
    </main>
  );
}

/* ───────── Interface 5 : administrateur et dashboard ───────── */
function Admin({ stores, offers, orders, reports, adminRecords, onSaveStores, onUpdateOffer, onRemoveOffer, onSaveAdminRecords, setReports, onLogout, activeSection, activeNavItem, onNavigateSection }) {
  const [clientSearch, setClientSearch] = useState("");
  const [offerSearch, setOfferSearch] = useState("");
  const [reservationStatus, setReservationStatus] = useState("all");
  const [reservationStore, setReservationStore] = useState("all");
  const [selectedClientId, setSelectedClientId] = useState("");
  const [confirmOfferId, setConfirmOfferId] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState("status");

  const offerFor = (order) => offers.find((offer) => offer.id === order.offerId);
  const storeForOrder = (order) => {
    const offer = offerFor(order);
    return offer ? stores.find((store) => store.id === offer.storeId) : undefined;
  };
  const pickedUpOrders = orders.filter((order) => order.status === "retiré");
  const productsSaved = pickedUpOrders.reduce((total, order) => total + orderProductCount(order), 0);
  const totalSavings = pickedUpOrders.reduce((total, order) => {
    const offer = offerFor(order);
    return total + (offer ? orderSavings(order, offer) : 0);
  }, 0);
  const totalPublished = offers.reduce((total, offer) => total + offer.qty * (hasProductChoices(offer) ? offer.contents.length : 1), 0);
  const impactRate = totalPublished ? Math.min(100, Math.round((productsSaved / totalPublished) * 100)) : 0;
  const normalizedClients = orders.reduce((byId, order) => {
    const digits = order.phone.replace(/\D/g, "");
    const id = digits ? `client:${digits}` : `client:name:${order.name.toLocaleLowerCase("fr").trim()}`;
    if (!byId.has(id)) byId.set(id, { id, name: order.name, phone: order.phone, orders: [] });
    byId.get(id).orders.push(order);
    return byId;
  }, new Map());
  const suspendedClients = new Set(adminRecords.map((record) => record.id));
  const clients = [...normalizedClients.values()].map((client) => ({
    ...client,
    suspended: suspendedClients.has(client.id),
    savings: client.orders.reduce((total, order) => {
      if (order.status !== "retiré") return total;
      const offer = offerFor(order);
      return total + (offer ? orderSavings(order, offer) : 0);
    }, 0),
  }));
  const activeClients = clients.filter((client) => !client.suspended).length;
  const repeatClientCount = clients.filter((client) => client.orders.length > 1).length;
  const retentionRate = clients.length ? Math.round((repeatClientCount / clients.length) * 100) : null;
  const activeMerchants = stores.filter((store) => store.active).length;
  const pickupRate = orders.length ? Math.round((pickedUpOrders.length / orders.length) * 100) : 0;
  const categories = OFFER_CATEGORIES.filter(([id]) => id !== "all").map(([id, label]) => ({
    id,
    label,
    count: offers.filter((offer) => !offer.archived && offerCategory(offer) === id).length,
  }));
  const maxCategory = Math.max(1, ...categories.map((category) => category.count));
  const reservationsByDay = new Map(MANAGER_SALES_DAYS.map((day) => [day.key, 0]));
  const savingsByDay = new Map(MANAGER_SALES_DAYS.map((day) => [day.key, 0]));
  let hasDatedReservations = false;
  let hasDatedPickups = false;
  orders.forEach((order) => {
    if (order.createdAt) {
      const date = new Date(order.createdAt);
      if (!Number.isNaN(date.getTime())) {
        hasDatedReservations = true;
        const key = MANAGER_DATE_KEY(date);
        if (reservationsByDay.has(key)) reservationsByDay.set(key, reservationsByDay.get(key) + 1);
      }
    }
    if (order.status === "retiré" && order.pickedUpAt) {
      const date = new Date(order.pickedUpAt);
      if (!Number.isNaN(date.getTime())) {
        hasDatedPickups = true;
        const key = MANAGER_DATE_KEY(date);
        const offer = offerFor(order);
        if (savingsByDay.has(key) && offer) savingsByDay.set(key, savingsByDay.get(key) + orderSavings(order, offer));
      }
    }
  });
  const reservationTrend = MANAGER_SALES_DAYS.map((day) => ({ ...day, value: reservationsByDay.get(day.key) }));
  const savingsTrend = MANAGER_SALES_DAYS.map((day) => ({ ...day, value: savingsByDay.get(day.key) }));
  const filteredClients = clients.filter((client) => `${client.name} ${client.phone}`.toLocaleLowerCase("fr").includes(clientSearch.trim().toLocaleLowerCase("fr")));
  const filteredOffers = offers.filter((offer) => {
    const store = stores.find((candidate) => candidate.id === offer.storeId);
    return `${offer.title} ${store?.name || ""}`.toLocaleLowerCase("fr").includes(offerSearch.trim().toLocaleLowerCase("fr"));
  });
  const filteredOrders = orders.filter((order) => {
    const store = storeForOrder(order);
    return (reservationStatus === "all" || order.status === reservationStatus)
      && (reservationStore === "all" || String(store?.id) === reservationStore);
  });
  const selectedClient = clients.find((client) => client.id === selectedClientId);
  const customerOrders = selectedClient?.orders || [];
  const sectionTitles = {
    overview: "Vue d’ensemble",
    clients: "Gestion des clients",
    merchants: "Gestion des commerçants",
    offers: "Modération des offres",
    orders: "Réservations",
    settings: "Paramètres",
  };
  const navItems = [
    ["overview", "Dashboard global", "⌂", "overview"],
    ["clients", "Gestion des clients", "♙", "clients"],
    ["merchants", "Gestion des commerçants", "⌂", "merchants"],
    ["merchants", "Validation des partenaires", "✓", "validation"],
    ["offers", "Gestion des offres", "▤", "offers"],
    ["orders", "Gestion des réservations", "◷", "orders"],
    ["overview", "Statistiques et impact", "♻", "impact"],
    ["settings", "Paramètres", "⚙", "settings"],
    ["logout", "Déconnexion", "↪", "logout"],
  ];
  const notifyResult = (result, successMessage) => {
    setFeedbackType(result.ok ? "status" : "error");
    setFeedback(result.ok ? successMessage : result.error);
  };
  const toggleStore = (storeId, property) => {
    const nextStores = stores.map((store) => store.id === storeId ? { ...store, [property]: !store[property] } : store);
    const result = onSaveStores(nextStores);
    notifyResult(result, property === "verified"
      ? (nextStores.find((store) => store.id === storeId).verified ? "Commerce validé." : "Validation du commerce retirée.")
      : (nextStores.find((store) => store.id === storeId).active ? "Commerce réactivé." : "Commerce suspendu."));
  };
  const toggleClient = (client) => {
    const nextRecords = client.suspended
      ? adminRecords.filter((record) => record.id !== client.id)
      : [...adminRecords, { id: client.id, type: "client", suspended: true }];
    const result = onSaveAdminRecords(nextRecords);
    notifyResult(result, client.suspended ? "Client réactivé." : "Client suspendu.");
  };
  const moderateOffer = (offer, moderationStatus) => {
    const result = onUpdateOffer(offer.id, { moderationStatus });
    notifyResult(result, moderationStatus === "approved" ? "Offre acceptée et visible dans l’espace client." : "Offre refusée et masquée dans l’espace client.");
  };
  const removeOffer = (offer) => {
    const result = onRemoveOffer(offer.id);
    if (result.ok) setConfirmOfferId(null);
    notifyResult(result, orders.some((order) => order.offerId === offer.id)
      ? "Offre retirée de la vente; l’historique des réservations est conservé."
      : "Offre supprimée.");
  };
  const renderTrend = (title, data, hasDates, formatter, emptyMessage) => {
    const maximum = Math.max(1, ...data.map((point) => point.value));
    return (
      <section className="card admin-chart-card">
        <h3>{title}</h3>
        <p className="mute">7 derniers jours · données datées uniquement</p>
        {hasDates ? (
          <div className="admin-trend-chart" role="img" aria-label={title}>
            {data.map((point) => (
              <div className="admin-trend-point" key={point.key} title={`${point.label} : ${formatter(point.value)}`}>
                <span>{formatter(point.value)}</span>
                <i style={{ height: `${point.value ? Math.max(6, (point.value / maximum) * 100) : 2}px` }} />
                <small>{point.label}</small>
              </div>
            ))}
          </div>
        ) : <p className="admin-chart-empty" role="status">{emptyMessage}</p>}
      </section>
    );
  };
  const renderDashboard = () => (
    <>
      <section className="grid admin-stat-grid" aria-label="Statistiques de la plateforme">
        <div className="kpi"><b>{activeClients}</b><span>clients connus actifs</span><small>Profils déduits des réservations enregistrées.</small></div>
        <div className="kpi"><b>{activeMerchants}</b><span>commerçants actifs</span><small>Sur {stores.length} commerces enregistrés.</small></div>
        <div className="kpi"><b>Non disponible</b><span>visiteurs</span><small>Aucune mesure de fréquentation n’est collectée.</small></div>
        <div className="kpi"><b>{orders.length}</b><span>réservations au total</span><small>Tous statuts confondus.</small></div>
        <div className="kpi"><b>{productsSaved}</b><span>produits sauvés</span><small>Réservations marquées « retiré ».</small></div>
        <div className="kpi"><b>{(productsSaved * KG_PAR_PRODUIT).toFixed(1).replace(".", ",")} kg</b><span>nourriture sauvée · estimation</span><small>Hypothèse : {KG_PAR_PRODUIT.toFixed(1).replace(".", ",")} kg par produit retiré.</small></div>
        <div className="kpi"><b>{dt(totalSavings)}</b><span>économies des clients</span><small>Calculées uniquement après retrait.</small></div>
        <div className="kpi"><b>{pickupRate} %</b><span>taux de retrait</span><small>Retraits validés / réservations totales.</small></div>
        <div className="kpi"><b>{retentionRate === null ? "Non disponible" : `${retentionRate} %`}</b><span>taux de fidélisation observé</span><small>Clients connus ayant réservé plusieurs fois.</small></div>
      </section>
      <ContributionCard
        title="Impact anti-gaspillage"
        percentage={impactRate}
        description={`${productsSaved} produit(s) retiré(s) sur ${totalPublished} unité(s) publiées. L’estimation du poids utilise ${KG_PAR_PRODUIT.toFixed(1).replace(".", ",")} kg par produit.`}
        encouragement={productsSaved ? "Les chiffres évoluent avec les retraits réellement enregistrés." : "Les retraits validés alimenteront cet indicateur."}
      />
      <div className="admin-chart-grid">
        {renderTrend("Évolution des réservations", reservationTrend, hasDatedReservations, (value) => `${value}`, "Non disponible : les réservations préchargées n’ont pas de date. Les nouvelles réservations datées alimenteront le graphique.")}
        {renderTrend("Évolution des économies", savingsTrend, hasDatedPickups, dt, "Non disponible : aucun retrait daté n’est enregistré.")}
      </div>
      <div className="admin-lower-grid">
        <section className="card admin-category-card">
          <h3>Répartition des offres par catégorie</h3>
          <p className="mute">Offres non archivées, classées selon leur catégorie.</p>
          <div className="admin-category-list">
            {categories.map((category) => (
              <div className="admin-category-row" key={category.id}>
                <div><span>{category.label}</span><b>{category.count}</b></div>
                <div className="admin-category-track"><i style={{ width: `${(category.count / maxCategory) * 100}%` }} /></div>
              </div>
            ))}
          </div>
        </section>
        <section className="card admin-impact-summary">
          <h3>Indicateurs d’impact</h3>
          <div className="admin-impact-stat"><span>Produits retirés</span><b>{productsSaved}</b></div>
          <div className="admin-impact-stat"><span>Poids estimé</span><b>{(productsSaved * KG_PAR_PRODUIT).toFixed(1).replace(".", ",")} kg</b></div>
          <div className="admin-impact-stat"><span>Économies clients</span><b>{dt(totalSavings)}</b></div>
          <div className="admin-impact-stat"><span>Retraits validés</span><b>{pickedUpOrders.length}/{orders.length}</b></div>
        </section>
      </div>
      <section className="card admin-reports" id="admin-reports">
        <div className="row"><h3>Signalements de démonstration</h3><span className="pill">{reports.filter((report) => report.open).length} ouverts</span></div>
        <p className="mute">Signalements préchargés fictifs; leur état reste temporaire en mémoire.</p>
        {reports.map((report) => (
          <div key={report.id} className="admin-report-row">
            <span>{stores.find((store) => store.id === report.storeId)?.name || "Commerce inconnu"} : {report.text}</span>
            {report.open
              ? <button className="btn alt sm" type="button" onClick={() => setReports(reports.map((item) => item.id === report.id ? { ...item, open: false } : item))}>Marquer traité</button>
              : <span className="pill g">Traité</span>}
          </div>
        ))}
      </section>
    </>
  );
  const renderClients = () => (
    <>
      <section className="admin-toolbar card">
        <label htmlFor="admin-client-search">Rechercher un client</label>
        <input id="admin-client-search" type="search" value={clientSearch} onChange={(event) => setClientSearch(event.target.value)} placeholder="Nom ou téléphone" />
        <span className="pill">{filteredClients.length} résultat(s)</span>
      </section>
      <p className="admin-data-note">Les profils clients sont déduits des noms et téléphones présents dans les réservations; aucun compte ou e-mail n’est enregistré dans ce prototype.</p>
      {selectedClient && (
        <section className="card admin-client-detail">
          <div className="row">
            <div><h3>{selectedClient.name}</h3><p className="mute">{selectedClient.phone} · {selectedClient.suspended ? "Suspendu" : "Actif"}</p></div>
            <button className="btn ghost sm" type="button" onClick={() => setSelectedClientId("")}>Fermer les détails</button>
          </div>
          <div className="admin-client-detail-stats">
            <span>{selectedClient.orders.length} réservation(s)</span>
            <span>{selectedClient.orders.filter((order) => order.status === "retiré").length} retrait(s)</span>
            <span>{dt(selectedClient.savings)} d’économies après retrait</span>
          </div>
          <div className="scroll"><table>
            <thead><tr><th>Offre</th><th>Commerce</th><th>Date</th><th>Montant</th><th>Statut</th></tr></thead>
            <tbody>{customerOrders.map((order) => {
              const offer = offerFor(order);
              const store = storeForOrder(order);
              return <tr key={order.id}><td>{offer?.title || "Offre indisponible"}</td><td>{store?.name || "Non disponible"}</td><td>{formatDateTime(order.createdAt)}</td><td>{offer ? dt(orderPrice(order, offer)) : "Non disponible"}</td><td><span className="pill">{order.status}</span></td></tr>;
            })}</tbody>
          </table></div>
        </section>
      )}
      <section className="card scroll admin-table-card">
        <table>
          <thead><tr><th>Client</th><th>Téléphone</th><th>Réservations</th><th>Économies</th><th>Statut</th><th>Actions</th></tr></thead>
          <tbody>{filteredClients.map((client) => (
            <tr key={client.id}>
              <td>{client.name}<small className="admin-cell-note">Profil déduit des réservations</small></td>
              <td>{client.phone || "Non disponible"}</td>
              <td>{client.orders.length}</td>
              <td>{dt(client.savings)}</td>
              <td><span className={`pill ${client.suspended ? "r" : "g"}`}>{client.suspended ? "Suspendu" : "Actif"}</span></td>
              <td className="admin-actions">
                <button className="btn ghost sm" type="button" onClick={() => setSelectedClientId(client.id)}>Consulter</button>
                <button className={`btn sm ${client.suspended ? "alt" : "bad"}`} type="button" onClick={() => toggleClient(client)}>{client.suspended ? "Réactiver" : "Suspendre"}</button>
              </td>
            </tr>
          ))}</tbody>
        </table>
        {!filteredClients.length && <p className="mute">Aucun client ne correspond à la recherche.</p>}
      </section>
    </>
  );
  const renderMerchants = () => (
    <section className="card scroll admin-table-card">
      <p className="admin-data-note">Les commerces et leurs statuts sont enregistrés dans le stockage local; la validation et la suspension affectent la visibilité des offres côté client.</p>
      <table>
        <thead><tr><th>Commerce</th><th>Catégorie</th><th>Ville</th><th>Réservations</th><th>Validation</th><th>Statut</th><th>Actions</th></tr></thead>
        <tbody>{stores.map((store) => {
          const storeOrders = orders.filter((order) => storeForOrder(order)?.id === store.id);
          return (
            <tr key={store.id}>
              <td>{store.name}</td><td>{KIND[store.kind]}</td><td>{store.city}</td><td>{storeOrders.length}</td>
              <td><span className={`pill ${store.verified ? "g" : ""}`}>{store.verified ? "Validé" : "À valider"}</span></td>
              <td><span className={`pill ${store.active ? "g" : "r"}`}>{store.active ? "Actif" : "Suspendu"}</span></td>
              <td className="admin-actions">
                <button className="btn ghost sm" type="button" onClick={() => toggleStore(store.id, "verified")}>{store.verified ? "Retirer validation" : "Valider"}</button>
                <button className={`btn sm ${store.active ? "bad" : "alt"}`} type="button" onClick={() => toggleStore(store.id, "active")}>{store.active ? "Suspendre" : "Réactiver"}</button>
              </td>
            </tr>
          );
        })}</tbody>
      </table>
    </section>
  );
  const renderOffers = () => (
    <>
      <section className="admin-toolbar card">
        <label htmlFor="admin-offer-search">Rechercher une offre ou un commerce</label>
        <input id="admin-offer-search" type="search" value={offerSearch} onChange={(event) => setOfferSearch(event.target.value)} placeholder="Nom de l’offre ou du commerce" />
        <span className="pill">{filteredOffers.length} offre(s)</span>
      </section>
      <section className="card scroll admin-table-card">
        <table>
          <thead><tr><th>Offre</th><th>Commerce</th><th>Catégorie</th><th>Prix</th><th>Stock</th><th>Modération</th><th>Actions</th></tr></thead>
          <tbody>{filteredOffers.map((offer) => {
            const store = stores.find((candidate) => candidate.id === offer.storeId);
            const rejected = offer.moderationStatus === "rejected";
            return (
              <tr key={offer.id}>
                <td>{offer.title}{offer.archived && <small className="admin-cell-note">Retirée de la vente</small>}</td>
                <td>{store?.name || "Commerce inconnu"}</td><td>{OFFER_CATEGORIES.find(([id]) => id === offerCategory(offer))?.[1] || "Non disponible"}</td>
                <td>{dt(offer.price)}</td><td>{offerStock(offer)}</td>
                <td><span className={`pill ${rejected ? "r" : "g"}`}>{rejected ? "Refusée" : "Acceptée"}</span></td>
                <td className="admin-actions">
                  <button className={`btn sm ${rejected ? "alt" : "ghost"}`} type="button" onClick={() => moderateOffer(offer, rejected ? "approved" : "rejected")}>{rejected ? "Accepter" : "Refuser"}</button>
                  {confirmOfferId === offer.id ? (
                    <span className="admin-confirm-offer"><span>{orders.some((order) => order.offerId === offer.id) ? "Retirer et conserver l’historique ?" : "Supprimer cette offre ?"}</span><button className="btn bad sm" type="button" onClick={() => removeOffer(offer)}>Confirmer</button><button className="btn ghost sm" type="button" onClick={() => setConfirmOfferId(null)}>Annuler</button></span>
                  ) : !offer.archived && (
                    <button className="btn bad sm" type="button" onClick={() => setConfirmOfferId(offer.id)}>Supprimer</button>
                  )}
                </td>
              </tr>
            );
          })}</tbody>
        </table>
        {!filteredOffers.length && <p className="mute">Aucune offre ne correspond à la recherche.</p>}
      </section>
    </>
  );
  const renderOrders = () => (
    <>
      <section className="admin-toolbar admin-order-filters card">
        <div><label htmlFor="admin-order-status">Statut</label><select id="admin-order-status" value={reservationStatus} onChange={(event) => setReservationStatus(event.target.value)}>
          <option value="all">Tous les statuts</option><option value="réservé">Réservé</option><option value="accepté">Accepté</option><option value="retiré">Retiré</option><option value="refusé">Refusé</option><option value="annulé">Annulé</option>
        </select></div>
        <div><label htmlFor="admin-order-store">Commerçant</label><select id="admin-order-store" value={reservationStore} onChange={(event) => setReservationStore(event.target.value)}>
          <option value="all">Tous les commerces</option>{stores.map((store) => <option key={store.id} value={String(store.id)}>{store.name}</option>)}
        </select></div>
        <span className="pill">{filteredOrders.length} réservation(s)</span>
      </section>
      <section className="card scroll admin-table-card">
        <table>
          <thead><tr><th>Client</th><th>Téléphone</th><th>Offre</th><th>Commerce</th><th>Quantité</th><th>Montant</th><th>Date</th><th>Statut</th></tr></thead>
          <tbody>{filteredOrders.map((order) => {
            const offer = offerFor(order);
            const store = storeForOrder(order);
            return <tr key={order.id}><td>{order.name}</td><td>{order.phone}</td><td>{offer?.title || "Offre indisponible"}</td><td>{store?.name || "Non disponible"}</td><td>{orderProductCount(order)}</td><td>{offer ? dt(orderPrice(order, offer)) : "Non disponible"}</td><td>{formatDateTime(order.createdAt)}</td><td><span className={`pill ${order.status === "retiré" || order.status === "accepté" ? "g" : ["refusé", "annulé"].includes(order.status) ? "r" : ""}`}>{order.status}</span></td></tr>;
          })}</tbody>
        </table>
        {!filteredOrders.length && <p className="mute">Aucune réservation ne correspond à ces filtres.</p>}
      </section>
    </>
  );
  const sectionContent = {
    overview: renderDashboard,
    clients: renderClients,
    merchants: renderMerchants,
    offers: renderOffers,
    orders: renderOrders,
    settings: () => (
      <section className="card admin-settings-card">
        <p className="client-eyebrow">Préférences de démonstration</p>
        <h3>Paramètres de la plateforme</h3>
        <p className="mute">Les paramètres de comptes, d’offres et de réservations sont gérés dans les sections dédiées. Ce prototype ne dispose pas de service de configuration distant.</p>
        <div className="admin-settings-summary"><span>Stockage</span><b>LocalStorage de ce navigateur</b><span>Authentification</span><b>Simulation frontend</b><span>Données initiales</span><b>Jeu de démonstration</b></div>
      </section>
    ),
  };
  return (
    <main className="page admin-shell" aria-label="Tableau de bord administrateur">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-brand"><span className="admin-brand-mark">S</span><div><b>SecondServe</b><small>Administration · démo locale</small></div></div>
        <nav aria-label="Navigation administrative">
          {navItems.map(([id, label, icon, key]) => (
            <button className={activeNavItem === key ? "active" : ""} type="button" key={key} aria-current={activeNavItem === key ? "page" : undefined} onClick={() => {
              if (key === "logout") {
                onLogout?.();
                return;
              }
              onNavigateSection(id, key);
              setFeedback("");
            }}>
              <span aria-hidden="true">{icon}</span>{label}
            </button>
          ))}
        </nav>
        <p className="admin-sidebar-note">Les données affichées proviennent du stockage local et des réservations de démonstration.</p>
      </aside>
      <section className="admin-workspace">
        <header className="admin-page-heading">
          <div><p className="merchant-eyebrow">Console de pilotage</p><h2>{sectionTitles[activeSection]}</h2></div>
          <span className="pill">Données locales · prototype</span>
        </header>
        {feedback && <p className={feedbackType === "error" ? "storage-warning admin-feedback" : "ok admin-feedback"} role={feedbackType === "error" ? "alert" : "status"}>{feedback}</p>}
        {sectionContent[activeSection]()}
      </section>
    </main>
  );
}

function PublicHome({ offers, stores, onNavigate }) {
  const activeOffers = offers.filter((offer) => {
    const store = stores.find((item) => item.id === offer.storeId);
    return !offer.archived && offer.moderationStatus !== "rejected" && store?.active && offerStock(offer) > 0;
  });
  const featuredOffers = activeOffers.slice(0, 4);
  const heroImage = featuredOffers[0]?.image || FOOD_IMAGES.meal;

  return (
    <main className="public-home">
      <section className="public-home-hero">
        <div className="public-home-copy">
          <span className="public-home-kicker">La bonne surprise du jour</span>
          <h2>Les bons produits méritent une seconde chance.</h2>
          <p>Découvrez les surplus de vos commerces de quartier, réservez vos favoris et profitez de petits prix tout en réduisant le gaspillage alimentaire.</p>
          <div className="public-home-actions">
            <button className="btn" type="button" onClick={() => onNavigate("client")}>Découvrir les offres <span aria-hidden="true">→</span></button>
          </div>
        </div>
        <div className="public-home-visual">
          <img src={heroImage} alt="Sélection de produits alimentaires frais" />
        </div>
      </section>

      <section className="public-home-section public-featured" aria-labelledby="public-featured-heading">
        <div className="public-section-heading">
          <div><p className="public-eyebrow">Sélection du moment</p><h2 id="public-featured-heading">Nos offres du moment</h2><p>Les produits disponibles dans votre démonstration locale.</p></div>
          <button className="public-text-link" type="button" onClick={() => onNavigate("client")}>Voir toutes les offres <span aria-hidden="true">→</span></button>
        </div>
        {featuredOffers.length ? (
          <div className="public-featured-grid">
            {featuredOffers.map((offer) => {
              const store = stores.find((item) => item.id === offer.storeId);
              return (
                <article className="public-featured-card" key={offer.id}>
                  <button className="public-featured-image" type="button" onClick={() => onNavigate("client")} aria-label={`Découvrir l’offre ${offer.title}`}>
                    <img src={offer.image || FOOD_IMAGES.groceries} alt="" />
                    {offer.price < offer.normal && <span className="public-discount">{Math.round((1 - offer.price / offer.normal) * 100)} % de remise</span>}
                  </button>
                  <div className="public-featured-copy"><small>{store?.name || "Commerce de quartier"}</small><h3>{offer.title}</h3>
                    <div className="public-featured-price"><b>{dt(offer.price)}</b>{offer.price < offer.normal && <del>{dt(offer.normal)}</del>}<span>{offerStock(offer)} disponible(s)</span></div>
                    <button className="public-featured-cta" type="button" onClick={() => onNavigate("client")}>Explorer les offres</button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : <p className="card public-empty">Aucune offre n’est disponible pour le moment.</p>}
      </section>

      <section className="public-home-section public-how-section" aria-labelledby="public-how-heading">
        <div className="public-how-intro"><p className="public-eyebrow">Simple et local</p><h2 id="public-how-heading">Comment ça marche&nbsp;?</h2><p>Réservez les surplus proposés par les commerces près de chez vous.</p></div>
        <div className="public-how-steps">
          {[["01", "Découvrez", "Parcourez les offres et les commerces près de chez vous."], ["02", "Réservez", "Choisissez votre offre et la quantité souhaitée."], ["03", "Récupérez", "Présentez-vous au commerce pendant l’horaire indiqué."]].map(([number, title, description]) => (
            <article className="public-how-step" key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div><i aria-hidden="true">↗</i></article>
          ))}
        </div>
      </section>

      <section className="public-home-section public-why-section" aria-labelledby="public-why-heading">
        <div className="public-section-heading"><div><p className="public-eyebrow">Mieux pour tous</p><h2 id="public-why-heading">Pourquoi choisir SecondServe&nbsp;?</h2></div></div>
        <div className="public-why-grid">
          <article><span aria-hidden="true">♡</span><h3>Des économies concrètes</h3><p>Des produits à prix réduit, avec les détails utiles avant de réserver.</p></article>
          <article><span aria-hidden="true">⌖</span><h3>À deux pas de chez vous</h3><p>Des offres de commerces locaux et des horaires de retrait précisés.</p></article>
          <article><span aria-hidden="true">♻</span><h3>Un impact qui a du sens</h3><p>Chaque retrait contribue à valoriser les surplus alimentaires.</p></article>
        </div>
      </section>

    </main>
  );
}

function PublicPages({ page, onNavigate, onRegister, onLogin, onDemoLogin }) {
  const [form, setForm] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [contactSent, setContactSent] = useState(false);
  const isSignup = page === "signup";
  const isLogin = page === "login";

  const updateField = (event) => setForm((previous) => ({ ...previous, [event.target.name]: event.target.value }));
  const submitSignup = (event) => {
    event.preventDefault();
    const result = onRegister(form);
    setFeedback({ type: result.ok ? "status" : "error", text: result.ok
      ? "Compte de démonstration créé. Vous pouvez maintenant vous connecter avec ces identifiants."
      : result.error });
  };
  const submitLogin = (event) => {
    event.preventDefault();
    const result = onLogin(form);
    if (!result.ok) setFeedback({ type: "error", text: result.error });
  };

  if (page === "about") {
    return (
      <main className="page public-page">
        <section className="public-hero">
          <p className="merchant-eyebrow">Notre démarche</p>
          <h2>À propos de SecondServe</h2>
          <p>SecondServe met en relation les personnes qui souhaitent profiter de bons produits et les commerces qui ont des surplus encore consommables.</p>
          <button className="btn" type="button" onClick={() => onNavigate("client")}>Découvrir les offres</button>
        </section>
        <section className="public-card-grid">
          <article className="card public-card"><span className="public-icon" aria-hidden="true">♻</span><h3>Moins de gaspillage</h3><p>Donner une seconde chance aux produits disponibles en fin de journée ou en surplus.</p></article>
          <article className="card public-card"><span className="public-icon" aria-hidden="true">♡</span><h3>Des économies utiles</h3><p>Accéder à des offres locales à prix accessible, avec les informations utiles avant réservation.</p></article>
          <article className="card public-card"><span className="public-icon" aria-hidden="true">⌂</span><h3>Une démarche de proximité</h3><p>Favoriser les échanges entre clients et commerces de quartier autour d’une consommation plus responsable.</p></article>
        </section>
        <p className="public-disclaimer">SecondServe est présenté ici sous forme de prototype frontend. Les offres et commerces affichés sont des données de démonstration.</p>
      </main>
    );
  }

  if (page === "how") {
    return (
      <main className="page public-page">
        <section className="public-hero">
          <p className="merchant-eyebrow">Simple et local</p>
          <h2>Comment ça marche&nbsp;?</h2>
          <p>Parcourez les offres disponibles, réservez auprès d’un commerce et récupérez votre commande pendant les horaires indiqués.</p>
        </section>
        <section className="public-steps">
          {[["01", "Choisissez", "Recherchez une offre et consultez son prix, sa quantité disponible, ses ingrédients et les informations de retrait."], ["02", "Réservez", "Indiquez votre nom, votre téléphone et la quantité souhaitée. La réservation est simulée et conservée dans ce navigateur."], ["03", "Récupérez", "Présentez-vous au commerce pendant la plage de retrait. Le paiement se fait directement sur place dans cette démonstration."]].map(([number, title, description]) => (
            <article className="card public-step" key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div></article>
          ))}
        </section>
        <div className="public-cta"><p>Envie de voir les surplus disponibles&nbsp;?</p><button className="btn" type="button" onClick={() => onNavigate("client")}>Voir les offres</button></div>
      </main>
    );
  }

  if (page === "contact") {
    return (
      <main className="page public-page">
        <section className="public-hero">
          <p className="merchant-eyebrow">Nous contacter</p>
          <h2>Une question ou une idée&nbsp;?</h2>
          <p>Utilisez ce formulaire de démonstration pour préparer un message. Aucun courriel n’est envoyé depuis cette application frontend.</p>
        </section>
        <section className="card public-form-card">
          {contactSent ? (
            <p className="ok" role="status">Votre message a été validé dans cette démonstration, mais il n’a pas été envoyé.</p>
          ) : (
            <form onSubmit={(event) => { event.preventDefault(); setContactSent(true); }}>
              <label htmlFor="contact-name">Nom</label><input id="contact-name" name="name" autoComplete="name" required />
              <label htmlFor="contact-email">E-mail</label><input id="contact-email" name="email" type="email" autoComplete="email" required />
              <label htmlFor="contact-subject">Sujet</label><input id="contact-subject" name="subject" required />
              <label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" minLength="10" required />
              <button className="btn" type="submit">Valider le message de démonstration</button>
            </form>
          )}
          <p className="public-disclaimer">Simulation uniquement · aucune donnée de contact n’est transmise ou conservée.</p>
        </section>
      </main>
    );
  }

  if (page === "faq") {
    return (
      <main className="page public-page">
        <section className="public-hero">
          <p className="merchant-eyebrow">Besoin d’aide&nbsp;?</p>
          <h2>Questions fréquentes</h2>
          <p>Quelques repères sur les offres et le fonctionnement du prototype SecondServe.</p>
        </section>
        <section className="public-faq">
          {[
            ["Les offres présentées sont-elles réelles ?", "Non. Les commerces, offres et réservations préchargés sont des données fictives de démonstration."],
            ["Comment réserver une offre ?", "Ouvrez une offre, choisissez la quantité et renseignez votre nom et votre téléphone. La réservation est enregistrée localement dans ce navigateur."],
            ["Comment se passe le paiement ?", "Le prototype simule un paiement en espèces lors du retrait. Aucun paiement en ligne n’est effectué."],
            ["Comment créer un compte ?", "Ouvrez Inscription, complétez les champs et choisissez le rôle Client ou Commerçant. Le compte est conservé localement sur cet appareil."],
            ["Mon mot de passe est-il sécurisé ?", "Non. L’authentification est une simulation frontend; le mot de passe est enregistré localement sans protection serveur. N’utilisez pas de vrai mot de passe."],
            ["Comment un commerçant gère-t-il ses offres ?", "Connectez-vous avec un compte de démonstration Commerçant. L’espace commerçant et ses modifications restent dans ce navigateur."],
          ].map(([question, answer]) => <details className="public-faq-item" key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </section>
      </main>
    );
  }

  if (page === "legal") {
    return (
      <main className="page public-page">
        <section className="public-hero"><p className="merchant-eyebrow">Informations</p><h2>Mentions légales</h2><p>SecondServe est présenté comme un prototype frontend de démonstration.</p></section>
        <section className="card public-legal-card"><h3>Fonctionnement de la démonstration</h3><p>Les commerces, offres, réservations et profils préchargés sont fictifs. Les nouvelles données sont enregistrées localement dans le navigateur utilisé.</p><h3>Authentification et paiements</h3><p>L’authentification est simulée et ne fournit aucune sécurité réelle. Aucun paiement, message ou courriel n’est transmis depuis ce prototype.</p><h3>Données locales</h3><p>Les données restent sur cet appareil dans le stockage local du navigateur; leur effacement depuis le navigateur peut les supprimer.</p></section>
      </main>
    );
  }

  if (isSignup || isLogin) {
    return (
      <main className="page public-page public-auth-page">
        <section className="public-auth-intro">
          <p className="merchant-eyebrow">SecondServe · démonstration locale</p>
          <h2>{isSignup ? "Créer un compte de démonstration" : "Connexion"}</h2>
          <p>{isSignup ? "Créez un profil local pour essayer l’espace client ou commerçant." : "Connectez-vous avec un compte créé dans ce navigateur."}</p>
          <div className="public-security-note" role="note">Authentification simulée uniquement : aucun backend, aucune sécurité réelle. N’utilisez pas de mot de passe personnel.</div>
        </section>
        <section className="card public-form-card">
          {isSignup ? (
            <form onSubmit={submitSignup}>
              <div className="two">
                <div><label htmlFor="signup-last-name">Nom</label><input id="signup-last-name" name="lastName" autoComplete="family-name" value={form.lastName || ""} onChange={updateField} required /></div>
                <div><label htmlFor="signup-first-name">Prénom</label><input id="signup-first-name" name="firstName" autoComplete="given-name" value={form.firstName || ""} onChange={updateField} required /></div>
              </div>
              <label htmlFor="signup-email">E-mail</label><input id="signup-email" name="email" type="email" autoComplete="email" value={form.email || ""} onChange={updateField} required />
              <label htmlFor="signup-phone">Téléphone</label><input id="signup-phone" name="phone" type="tel" autoComplete="tel" value={form.phone || ""} onChange={updateField} required />
              <label htmlFor="signup-password">Mot de passe fictif</label><input id="signup-password" name="password" type="password" autoComplete="new-password" minLength="8" value={form.password || ""} onChange={updateField} required />
              <fieldset className="public-role-choice"><legend>Choisissez votre rôle</legend>
                <label><input type="radio" name="role" value="client" checked={(form.role || "client") === "client"} onChange={updateField} /> Client</label>
                <label><input type="radio" name="role" value="merchant" checked={form.role === "merchant"} onChange={updateField} /> Commerçant</label>
              </fieldset>
              <button className="btn public-submit" type="submit">Créer mon compte de démonstration</button>
            </form>
          ) : (
            <form onSubmit={submitLogin}>
              <label htmlFor="login-email">E-mail</label><input id="login-email" name="email" type="email" autoComplete="username" value={form.email || ""} onChange={updateField} required />
              <label htmlFor="login-password">Mot de passe fictif</label><input id="login-password" name="password" type="password" autoComplete="current-password" value={form.password || ""} onChange={updateField} required />
              <button className="btn public-submit" type="submit">Se connecter</button>
            </form>
          )}
          {isLogin && <div className="demo-role-switcher"><p>Tester un espace · comptes fictifs</p><div>
            <button type="button" onClick={() => onDemoLogin("client")}>Client</button>
            <button type="button" onClick={() => onDemoLogin("merchant")}>Commerçant</button>
            <button type="button" onClick={() => onDemoLogin("admin")}>Administration</button>
          </div><small>Accès direct temporaire, sans créer ni modifier de compte local.</small></div>}
          {feedback && <p className={feedback.type === "error" ? "reservation-error" : "ok"} role={feedback.type === "error" ? "alert" : "status"}>{feedback.text}</p>}
          <p className="public-auth-switch">{isSignup ? "Vous avez déjà un compte ?" : "Pas encore de compte ?"}{" "}
            <button type="button" className="public-inline-link" onClick={() => onNavigate(isSignup ? "login" : "signup")}>{isSignup ? "Se connecter" : "Créer un compte"}</button>
          </p>
        </section>
      </main>
    );
  }

  return null;
}

/* ───────── Application : pages publiques et espaces de démonstration ───────── */
const PUBLIC_PAGES = [["home", "Accueil"], ["client", "Nos offres"], ["how", "Comment ça marche ?"], ["about", "À propos"], ["contact", "Contact"]];
const FOOTER_PAGES = [["about", "À propos"], ["faq", "FAQ"], ["contact", "Contact"], ["legal", "Mentions légales"]];
const CLIENT_NAV = [
  ["overview", "Vue d’ensemble", "⌂", "clients", "client-overview"],
  ["offers", "Explorer les offres", "⌕", "client", "client-offers-list"],
  ["reservations", "Mes réservations", "◷", "clients", "client-reservations"],
  ["savings", "Mes économies", "↗", "clients", "client-savings"],
  ["impact", "Mon impact écologique", "♻", "clients", "eco-heading"],
  ["notifications", "Notifications", "◉", "clients", "client-notifications-heading"],
  ["profile", "Mon profil", "♙", "clients", "client-profile"],
];
const MERCHANT_NAV = [
  ["dashboard", "Tableau de bord", "⌂", "manager", "merchant-dashboard"],
  ["offers", "Mes offres", "▤", "manager", "merchant-offers"],
  ["add", "Ajouter une offre", "+", "manager", "merchant-add-offer"],
  ["reservations", "Mes réservations", "◷", "manager", "merchant-reservations"],
  ["stock", "Gestion des stocks", "▦", "manager", "merchant-stock"],
  ["statistics", "Statistiques et revenus", "↗", "manager", "merchant-statistics"],
  ["store", "Mon commerce", "⌖", "manager", "merchant-store"],
  ["settings", "Paramètres", "⚙", "manager", "merchant-settings"],
];

export default function App() {
  const [page, setPage] = useState("home");
  const [authenticatedUser, setAuthenticatedUser] = useState(null);
  const [authMessage, setAuthMessage] = useState("");
  const [headerSearch, setHeaderSearch] = useState("");
  const [activeWorkspaceSection, setActiveWorkspaceSection] = useState("overview");
  const [adminNavigation, setAdminNavigation] = useState({ section: "overview", key: "overview" });
  const [publicMenuOpen, setPublicMenuOpen] = useState(false);
  const [persistedData] = useState(() => ({
    offers: readStoredArray(STORAGE_KEYS.offers, OFFERS0, isStoredOffer, "offres"),
    orders: readStoredArray(STORAGE_KEYS.orders, ORDERS0, isStoredOrder, "réservations"),
    stores: readStoredArray(STORAGE_KEYS.stores, STORES0, isStoredStore, "commerces"),
    admin: readStoredArray(STORAGE_KEYS.admin, [], isStoredAdminRecord, "statuts clients de l’administration"),
    accounts: readStoredArray(STORAGE_KEYS.accounts, [], isStoredAccount, "comptes de démonstration"),
  }));
  const lastStoredRaw = useRef({
    offers: persistedData.offers.raw,
    orders: persistedData.orders.raw,
    stores: persistedData.stores.raw,
    admin: persistedData.admin.raw,
    accounts: persistedData.accounts.raw,
  });
  const [stores, setStores] = useState(persistedData.stores.value);
  const [offers, setOffers] = useState(persistedData.offers.value);
  const [orders, setOrders] = useState(persistedData.orders.value);
  const [adminRecords, setAdminRecords] = useState(persistedData.admin.value);
  const [accounts, setAccounts] = useState(persistedData.accounts.value);
  const [reports, setReports] = useState(REPORTS0);
  const [storageErrors, setStorageErrors] = useState({
    offers: persistedData.offers.error,
    orders: persistedData.orders.error,
    stores: persistedData.stores.error,
    admin: persistedData.admin.error,
    accounts: persistedData.accounts.error,
  });

  const updateStorageError = (scope, error) => {
    setStorageErrors((previous) => {
      if (scope === "both") return { ...previous, offers: error, orders: error };
      return { ...previous, [scope]: error };
    });
  };
  const persistStores = (nextStores) => {
    if (!persistedData.stores.canPersist) {
      const result = {
        ok: false,
        scope: "stores",
        error: "Impossible d’enregistrer le profil : les commerces enregistrés sont illisibles ou le stockage est indisponible. Les données existantes n’ont pas été remplacées.",
      };
      updateStorageError(result.scope, result.error);
      return result;
    }
    const result = writeStoredArray(STORAGE_KEYS.stores, nextStores, "commerces", lastStoredRaw.current.stores, "stores");
    if (!result.ok) {
      updateStorageError(result.scope, result.error);
      return result;
    }
    lastStoredRaw.current.stores = result.raw;
    setStores(nextStores);
    setStorageErrors((previous) => ({ ...previous, stores: "" }));
    return result;
  };
  const persistAdminRecords = (nextRecords) => {
    if (!persistedData.admin.canPersist) {
      const result = {
        ok: false,
        scope: "admin",
        error: "Impossible de modifier le statut du client : les statuts administratifs enregistrés sont illisibles ou le stockage est indisponible. Les données existantes n’ont pas été remplacées.",
      };
      updateStorageError(result.scope, result.error);
      return result;
    }
    const result = writeStoredArray(STORAGE_KEYS.admin, nextRecords, "statuts clients", lastStoredRaw.current.admin, "admin");
    if (!result.ok) {
      updateStorageError(result.scope, result.error);
      return result;
    }
    lastStoredRaw.current.admin = result.raw;
    setAdminRecords(nextRecords);
    setStorageErrors((previous) => ({ ...previous, admin: "" }));
    return result;
  };
  const persistOffers = (nextOffers) => {
    if (!persistedData.offers.canPersist) {
      const result = {
        ok: false,
        scope: "offers",
        error: "Impossible de publier l’offre : les offres enregistrées sont illisibles ou le stockage est indisponible. Aucune modification n’a été appliquée et les données existantes n’ont pas été remplacées.",
      };
      return result;
    }
    const result = writeStoredArray(STORAGE_KEYS.offers, nextOffers, "offres", lastStoredRaw.current.offers, "offers");
    if (result.ok) {
      lastStoredRaw.current.offers = result.raw;
      setStorageErrors((previous) => ({ ...previous, offers: "" }));
    }
    return result;
  };
  const persistOrders = (nextOrders) => {
    if (!persistedData.orders.canPersist) {
      const result = {
        ok: false,
        scope: "orders",
        error: "Impossible de valider le retrait : les réservations enregistrées sont illisibles ou le stockage est indisponible. Le statut n’a pas été modifié.",
      };
      return result;
    }
    const result = writeStoredArray(STORAGE_KEYS.orders, nextOrders, "réservations", lastStoredRaw.current.orders, "orders");
    if (result.ok) {
      lastStoredRaw.current.orders = result.raw;
      setStorageErrors((previous) => ({ ...previous, orders: "" }));
    }
    return result;
  };
  const persistReservation = (nextOffers, nextOrders) => {
    const unavailableScopes = [];
    if (!persistedData.offers.canPersist) unavailableScopes.push("offers");
    if (!persistedData.orders.canPersist) unavailableScopes.push("orders");
    if (unavailableScopes.length) {
      const result = {
        ok: false,
        scope: unavailableScopes.length === 2 ? "both" : unavailableScopes[0],
        error: "Réservation impossible : le stockage des offres ou des réservations est illisible ou indisponible. Aucune réservation n’a été créée et le stock n’a pas été modifié.",
      };
      return result;
    }
    const result = writeOfferOrderSnapshot(
      nextOffers,
      nextOrders,
      lastStoredRaw.current.offers,
      lastStoredRaw.current.orders,
      "la réservation",
    );
    if (!result.ok) return result;
    lastStoredRaw.current = { ...lastStoredRaw.current, offers: result.offersRaw, orders: result.ordersRaw };
    setStorageErrors((previous) => ({ ...previous, offers: "", orders: "" }));
    return result;
  };

  const publish = (offer, offerId) => {
    let nextOffers;
    if (offerId !== undefined) {
      if (!offers.some((existing) => existing.id === offerId)) {
        return { ok: false, error: "Cette offre n’existe plus. Rechargez la page avant de la modifier." };
      }
      nextOffers = offers.map((existing) => (existing.id === offerId
        ? { ...offer, id: offerId, updatedAt: new Date().toISOString(), archived: false }
        : existing));
    } else {
      nextOffers = [{ ...offer, id: Date.now(), createdAt: new Date().toISOString(), archived: false }, ...offers];
    }
    const result = persistOffers(nextOffers);
    if (!result.ok) return result;
    setOffers(nextOffers);
    return result;
  };
  const updateOffer = (offerId, changes) => {
    const currentOffer = offers.find((offer) => offer.id === offerId);
    if (!currentOffer) return { ok: false, error: "Cette offre n’existe plus. Actualisez la page." };
    const nextOffers = offers.map((offer) => (offer.id === offerId ? { ...currentOffer, ...changes } : offer));
    const result = persistOffers(nextOffers);
    if (!result.ok) {
      updateStorageError(result.scope, result.error);
      return result;
    }
    setOffers(nextOffers);
    return result;
  };
  // Une offre déjà réservée n'est pas supprimée (historique) : elle est seulement retirée de la vente.
  const remove = (id) => {
    const nextOffers = orders.some((o) => o.offerId === id)
      ? offers.map((o) => (o.id === id ? { ...o, archived: true, left: 0, itemStocks: hasProductChoices(o) ? Object.fromEntries(o.contents.map((item) => [item.id, 0])) : o.itemStocks } : o))
      : offers.filter((o) => o.id !== id);
    const result = persistOffers(nextOffers);
    if (!result.ok) {
      updateStorageError(result.scope, result.error);
      return result;
    }
    setOffers(nextOffers);
    return result;
  };
  const order = ({ offerId, name, phone, qty, selectedItems, productCount, totalPrice, totalNormal }) => {
    const digits = phone.replace(/\D/g, "");
    const clientId = digits ? `client:${digits}` : `client:name:${name.toLocaleLowerCase("fr").trim()}`;
    if (adminRecords.some((record) => record.id === clientId)) {
      return { ok: false, error: "Ce profil client est suspendu dans cette démonstration; la réservation n’a pas été créée." };
    }
    const currentOffer = offers.find((offer) => offer.id === offerId);
    const stockChanged = currentOffer && (hasProductChoices(currentOffer)
      ? selectedItems.some((item) => {
        const content = currentOffer.contents.find((candidate) => candidate.id === item.id);
        return !content || item.qty > contentStock(currentOffer, content);
      })
      : qty > currentOffer.left);
    if (!currentOffer || stockChanged) {
      return {
        ok: false,
        error: "Le stock de cette offre vient de changer. Actualisez la page; aucune réservation n’a été créée.",
      };
    }
    const o = { id: Date.now(), offerId, name, phone, qty, selectedItems, productCount, totalPrice, totalNormal, code: String(Math.floor(1000 + Math.random() * 9000)), status: "réservé", mine: true, createdAt: new Date().toISOString() };
    const nextOrders = [o, ...orders];
    const nextOffers = offers.map((x) => {
      if (x.id !== offerId) return x;
      if (hasProductChoices(x)) {
        const itemStocks = Object.fromEntries(x.contents.map((item) => [item.id, contentStock(x, item)]));
        selectedItems.forEach((item) => {
          itemStocks[item.id] -= item.qty;
        });
        return { ...x, itemStocks, left: Math.max(0, ...x.contents.map((item) => itemStocks[item.id] ?? x.left)) };
      }
      return { ...x, left: x.left - qty };
    });
    const result = persistReservation(nextOffers, nextOrders);
    if (!result.ok) return result;
    setOrders(nextOrders);
    setOffers(nextOffers);
    return { ok: true, order: o };
  };
  const persistOfferOrderChanges = (nextOffers, nextOrders, operation) => {
    if (!persistedData.offers.canPersist || !persistedData.orders.canPersist) {
      const scope = !persistedData.offers.canPersist && !persistedData.orders.canPersist
        ? "both"
        : !persistedData.offers.canPersist ? "offers" : "orders";
      const result = {
        ok: false,
        scope,
        error: `Impossible d’enregistrer ${operation} : le stockage des offres ou des réservations est illisible ou indisponible. Aucune modification n’a été appliquée.`,
      };
      updateStorageError(scope, result.error);
      return result;
    }
    const result = writeOfferOrderSnapshot(
      nextOffers,
      nextOrders,
      lastStoredRaw.current.offers,
      lastStoredRaw.current.orders,
      operation,
    );
    if (!result.ok) {
      updateStorageError(result.scope, result.error);
      return result;
    }
    lastStoredRaw.current = { offers: result.offersRaw, orders: result.ordersRaw, stores: lastStoredRaw.current.stores };
    setStorageErrors((previous) => ({ ...previous, offers: "", orders: "" }));
    return result;
  };
  const updateOrderStatus = (id, status) => {
    const currentOrder = orders.find((candidate) => candidate.id === id);
    if (!currentOrder) return { ok: false, error: "Cette réservation n’existe plus. Actualisez la page." };
    const transitions = {
      réservé: ["accepté", "refusé", "annulé", "retiré"],
      accepté: ["refusé", "annulé", "retiré"],
    };
    if (!transitions[currentOrder.status]?.includes(status)) {
      return { ok: false, error: `La réservation au statut « ${currentOrder.status} » ne peut pas passer au statut « ${status} ».` };
    }
    const nextOrder = {
      ...currentOrder,
      status,
      ...(status === "retiré" ? { pickedUpAt: new Date().toISOString() } : {}),
    };
    const nextOrders = orders.map((orderItem) => (orderItem.id === id ? nextOrder : orderItem));
    const restoresStock = ["refusé", "annulé"].includes(status);
    let nextOffers = offers;
    if (restoresStock) {
      const currentOffer = offers.find((offer) => offer.id === currentOrder.offerId);
      if (!currentOffer) return { ok: false, error: "L’offre associée est introuvable; le statut et le stock n’ont pas été modifiés." };
      nextOffers = offers.map((offer) => {
        if (offer.id !== currentOffer.id) return offer;
        if (hasProductChoices(offer)) {
          const itemStocks = Object.fromEntries(offer.contents.map((item) => [item.id, contentStock(offer, item)]));
          const itemsToRestore = currentOrder.selectedItems?.length
            ? currentOrder.selectedItems
            : offer.contents.map((item) => ({ id: item.id, qty: currentOrder.qty }));
          itemsToRestore.forEach((item) => {
            if (Object.hasOwn(itemStocks, item.id)) itemStocks[item.id] = Math.min(offer.qty, itemStocks[item.id] + item.qty);
          });
          return { ...offer, itemStocks, left: Math.max(0, ...Object.values(itemStocks)) };
        }
        return { ...offer, left: Math.min(offer.qty, offer.left + currentOrder.qty) };
      });
    }
    const result = restoresStock
      ? persistOfferOrderChanges(nextOffers, nextOrders, status === "refusé" ? "le refus de la réservation" : "l’annulation de la réservation")
      : persistOrders(nextOrders);
    if (!result.ok) {
      if (result.scope) updateStorageError(result.scope, result.error);
      return result;
    }
    if (restoresStock) setOffers(nextOffers);
    setOrders(nextOrders);
    return result;
  };
  const pickup = (id) => updateOrderStatus(id, "retiré");

  const registerAccount = (form) => {
    if (!persistedData.accounts.canPersist) {
      return { ok: false, error: "Impossible de créer le compte : les comptes locaux sont illisibles ou le stockage est indisponible. Aucune donnée n’a été remplacée." };
    }
    const email = String(form.email || "").trim().toLocaleLowerCase("fr");
    const firstName = String(form.firstName || "").trim();
    const lastName = String(form.lastName || "").trim();
    const phone = String(form.phone || "").trim();
    const password = String(form.password || "");
    const role = form.role === "merchant" ? "merchant" : "client";
    if (!email || !firstName || !lastName || !phone || password.length < 8) {
      return { ok: false, error: "Vérifiez les champs requis et utilisez un mot de passe fictif d’au moins 8 caractères." };
    }
    if (accounts.some((account) => account.email === email)) {
      return { ok: false, error: "Un compte de démonstration utilise déjà cette adresse e-mail." };
    }
    const account = {
      id: `account:${email}`,
      firstName,
      lastName,
      email,
      phone,
      password,
      role,
      createdAt: new Date().toISOString(),
    };
    const nextAccounts = [...accounts, account];
    const result = writeStoredArray(STORAGE_KEYS.accounts, nextAccounts, "comptes de démonstration", lastStoredRaw.current.accounts, "accounts");
    if (!result.ok) return result;
    lastStoredRaw.current.accounts = result.raw;
    setAccounts(nextAccounts);
    setStorageErrors((previous) => ({ ...previous, accounts: "" }));
    return { ok: true };
  };
  const login = (form) => {
    if (!persistedData.accounts.canPersist) {
      return { ok: false, error: "Connexion impossible : les comptes de démonstration sont illisibles ou le stockage est indisponible." };
    }
    const currentAccounts = currentStoredValue(STORAGE_KEYS.accounts, lastStoredRaw.current.accounts, "comptes de démonstration", "accounts");
    if (!currentAccounts.ok) return currentAccounts;
    const email = String(form.email || "").trim().toLocaleLowerCase("fr");
    const account = accounts.find((candidate) => candidate.email === email && candidate.password === form.password);
    if (!account) return { ok: false, error: "Adresse e-mail ou mot de passe incorrect pour les comptes enregistrés dans ce navigateur." };
    setAuthenticatedUser(account);
    setPage(account.role === "merchant" ? "manager" : account.role === "admin" ? "admin" : "clients");
    setActiveWorkspaceSection("overview");
    setAdminNavigation({ section: "overview", key: "overview" });
    setAuthMessage("");
    return { ok: true };
  };
  const loginDemo = (role) => {
    const demoProfiles = {
      client: { id: "demo:client", firstName: "Amel", lastName: "Ben Salem", email: "client@secondserve.demo", phone: "20 111 222", role: "client" },
      merchant: { id: "demo:merchant", firstName: "Mehrez", lastName: "Ben Ali", email: "commerce@secondserve.demo", phone: "71 000 111", role: "merchant" },
      admin: { id: "demo:admin", firstName: "Équipe", lastName: "SecondServe", email: "admin@secondserve.demo", phone: "", role: "admin" },
    };
    const profile = demoProfiles[role];
    if (!profile) return;
    setAuthenticatedUser(profile);
    setPage(role === "client" ? "clients" : role === "merchant" ? "manager" : "admin");
    setActiveWorkspaceSection("overview");
    setAdminNavigation({ section: "overview", key: "overview" });
    setAuthMessage("Session de démonstration temporaire. Aucune donnée de compte n’a été créée.");
  };
  const logout = () => {
    setAuthenticatedUser(null);
    setPage("home");
    setActiveWorkspaceSection("overview");
    setAuthMessage("Vous êtes déconnecté de ce compte de démonstration.");
  };
  const navigateWorkspace = (targetPage, anchor, section) => {
    if (section) setActiveWorkspaceSection(section);
    setPage(targetPage);
    setAuthMessage("");
    if (!anchor) return;
    window.setTimeout(() => {
      if (anchor === "merchant-add-offer") {
        const addButton = document.getElementById(anchor);
        if (addButton?.textContent.includes("Ajouter une offre")) addButton.click();
        window.setTimeout(() => document.getElementById("merchant-offer-form-heading")?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
        return;
      }
      document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };
  const navigatePublic = (targetPage) => {
    setPage(targetPage);
    setAuthMessage("");
    setPublicMenuOpen(false);
  };
  const submitHeaderSearch = (event) => {
    event.preventDefault();
    navigateWorkspace("client", "client-offers-list", "offers");
  };
  const roleLabel = authenticatedUser?.role === "admin" ? "Administration" : authenticatedUser?.role === "merchant" ? "Commerçant" : "Client";
  const workspacePage = authenticatedUser && ["client", "clients", "manager", "admin"].includes(page);
  const roleMenu = authenticatedUser?.role === "client" ? CLIENT_NAV : authenticatedUser?.role === "merchant" ? MERCHANT_NAV : [];

  const openNotifications = () => {
    if (authenticatedUser?.role === "client") navigateWorkspace("clients", "client-notifications-heading", "notifications");
    else if (authenticatedUser?.role === "merchant") navigateWorkspace("manager", "merchant-reservations", "reservations");
    else {
      setAdminNavigation({ section: "overview", key: "impact" });
      navigateWorkspace("admin", "admin-reports", "impact");
    }
  };
  const openProfile = () => {
    if (authenticatedUser?.role === "client") navigateWorkspace("clients", "client-profile", "profile");
    else if (authenticatedUser?.role === "merchant") navigateWorkspace("manager", "merchant-store", "store");
    else {
      setAdminNavigation({ section: "settings", key: "settings" });
      navigateWorkspace("admin", null, "settings");
    }
  };
  const authorizedPage = (page !== "clients" || authenticatedUser?.role === "client")
    && (page !== "manager" || authenticatedUser?.role === "merchant")
    && (page !== "admin" || authenticatedUser?.role === "admin");
  const renderWorkspacePage = () => {
    if (!authorizedPage) {
      return <main className="page public-page"><section className="public-hero"><p className="merchant-eyebrow">Accès réservé</p><h2>Connectez-vous à votre espace</h2><p>Cette section est réservée au rôle correspondant. Les espaces client, commerçant et administrateur sont séparés dans cette démonstration.</p><button className="btn" type="button" onClick={() => navigatePublic("login")}>Aller à la connexion</button></section></main>;
    }
    if (page === "home") return <PublicHome offers={offers} stores={stores} onNavigate={navigatePublic} />;
    if (["about", "how", "contact", "faq", "legal", "signup", "login"].includes(page)) {
      return <PublicPages key={page} page={page} onNavigate={navigatePublic} onRegister={registerAccount} onLogin={login} onDemoLogin={loginDemo} />;
    }
    if (page === "client") return <Client offers={offers} stores={stores} onOrder={order} user={authenticatedUser} initialSearch={headerSearch} onSearchChange={setHeaderSearch} />;
    if (page === "clients") return <ClientDashboard offers={offers} stores={stores} orders={orders} user={authenticatedUser} onBrowse={() => navigateWorkspace("client", "client-offers-list", "offers")} />;
    if (page === "manager") return <Manager stores={stores} offers={offers} orders={orders} onPickup={pickup} onUpdateOrder={updateOrderStatus} onPublish={publish} onUpdateOffer={updateOffer} onRemove={remove} onSaveStores={persistStores} />;
    if (page === "admin") return <Admin
      stores={stores}
      offers={offers}
      orders={orders}
      reports={reports}
      adminRecords={adminRecords}
      onSaveStores={persistStores}
      onUpdateOffer={updateOffer}
      onRemoveOffer={remove}
      onSaveAdminRecords={persistAdminRecords}
      setReports={setReports}
      onLogout={logout}
      activeSection={adminNavigation.section}
      activeNavItem={adminNavigation.key}
      onNavigateSection={(section, key) => setAdminNavigation({ section, key })}
    />;
    return null;
  };

  return (
    <div className={`app ${authenticatedUser ? `app-role-${authenticatedUser.role}` : "app-public"}`}>
      <style>{CSS}</style>
      <header className={`top ${authenticatedUser ? "workspace-top" : "public-top"}`}>
        <div className="top-head">
          <button className="top-brand top-brand-link" type="button" onClick={() => authenticatedUser ? openProfile() : navigatePublic("home")} aria-label="SecondServe, accueil">
            <h1>SecondServe</h1>
          </button>
          {!authenticatedUser ? (
            <nav className={`roles public-navigation ${publicMenuOpen ? "is-open" : ""}`} aria-label="Navigation principale">
              {PUBLIC_PAGES.map(([id, label]) => <button key={id} type="button" className={page === id ? "on" : ""} aria-current={page === id ? "page" : undefined} onClick={() => navigatePublic(id)}>{label}</button>)}
            </nav>
          ) : authenticatedUser.role === "client" ? (
            <form className="header-search" role="search" onSubmit={submitHeaderSearch}>
              <span aria-hidden="true">⌕</span>
              <input type="search" aria-label="Rechercher un produit ou une catégorie" placeholder="Rechercher un produit ou une catégorie" value={headerSearch} onChange={(event) => setHeaderSearch(event.target.value)} />
              <button type="submit">Rechercher</button>
            </form>
          ) : <span className="workspace-header-caption">{roleLabel}</span>}
          <div className="top-actions">
            {authenticatedUser ? (
              <>
                <button className="workspace-header-icon" type="button" onClick={openNotifications} aria-label="Ouvrir les notifications"><span aria-hidden="true">◉</span><small>Notifications</small></button>
                <button className="workspace-profile" type="button" onClick={openProfile}><span className="workspace-avatar">{authenticatedUser.firstName.charAt(0)}</span><span><b>{authenticatedUser.firstName}</b><small>{roleLabel}</small></span><i aria-hidden="true">⌄</i></button>
                <button className="top-action workspace-logout-top" type="button" onClick={logout}>Déconnexion</button>
              </>
            ) : (
              <>
                <button className="top-action" type="button" onClick={() => navigatePublic("login")}>Connexion</button>
                <button className="top-action primary" type="button" onClick={() => navigatePublic("signup")}>Inscription</button>
                <button className="public-menu-toggle" type="button" aria-label={publicMenuOpen ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={publicMenuOpen} onClick={() => setPublicMenuOpen((open) => !open)}>☰</button>
              </>
            )}
          </div>
        </div>
      </header>
      {authMessage && <p className="auth-status" role="status">{authMessage}</p>}
      {[...new Set(Object.values(storageErrors).filter(Boolean))].map((error) => <p className="storage-warning" role="alert" key={error}>{error}</p>)}
      {workspacePage && authenticatedUser?.role !== "admin" ? (
        <div className={`workspace-layout workspace-${authenticatedUser.role}`}>
          <aside className="workspace-sidebar">
            <div className="workspace-sidebar-heading"><span className="workspace-avatar">{authenticatedUser.firstName.charAt(0)}</span><div><b>{authenticatedUser.role === "client" ? "Mon espace" : authenticatedUser.firstName}</b><small>{roleLabel}</small></div></div>
            <nav aria-label={`Navigation ${roleLabel.toLocaleLowerCase("fr")}`}>
              {roleMenu.map(([key, label, icon, target, anchor]) => (
                <button className={activeWorkspaceSection === key ? "active" : ""} type="button" key={key} aria-current={activeWorkspaceSection === key ? "page" : undefined} onClick={() => navigateWorkspace(target, anchor, key)}>
                  <span aria-hidden="true">{icon}</span>{label}
                </button>
              ))}
            </nav>
            <div className="workspace-sidebar-bottom"><p>Vos données restent dans ce navigateur.</p><button type="button" onClick={logout}><span aria-hidden="true">↪</span> Déconnexion</button></div>
          </aside>
          <section className="workspace-main">{renderWorkspacePage()}</section>
        </div>
      ) : <div className={workspacePage ? "workspace-admin-main" : "public-main"}>{renderWorkspacePage()}</div>}
      {workspacePage ? (
        <footer className="workspace-footer"><span>SecondServe · {roleLabel} · prototype local</span><span>Les données sont conservées dans ce navigateur.</span></footer>
      ) : (
        <footer className="site-footer">
          <div className="public-footer-brand"><b>SecondServe</b><span>Les bons produits méritent une seconde chance.</span></div>
          <nav aria-label="Liens de pied de page">{FOOTER_PAGES.map(([id, label]) => <button type="button" key={id} onClick={() => navigatePublic(id)}>{label}</button>)}</nav>
          <div className="public-footer-social"><span>Suivez la démarche</span><span className="public-social-chips"><i>Instagram</i><i>Facebook</i></span></div>
          <small>© SecondServe · Prototype frontend de démonstration</small>
        </footer>
      )}
    </div>
  );
}
