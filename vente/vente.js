const panelAuth = window.VitaLoadPanelAuth;
const catalogPageHeading = document.getElementById('catalog-page-heading');
const catalogView = document.getElementById('catalog-view');
const productView = document.getElementById('product-view');
const catalogControls = document.getElementById('catalog-controls');
const catalogStickyBar = document.getElementById('catalog-sticky-bar');
const openCatalogFiltersButton = document.getElementById('open-catalog-filters');
const openCreateProductButton = document.getElementById('open-create-product');
const openOrdersButton = document.getElementById('open-orders');
const openCartButton = document.getElementById('open-cart');
const cartItemCount = document.getElementById('cart-item-count');
const cartView = document.getElementById('cart-view');
const continueShoppingButton = document.getElementById('continue-shopping');
const cartMessage = document.getElementById('cart-message');
const cartEmptyMessage = document.getElementById('cart-empty');
const cartItemsList = document.getElementById('cart-items');
const cartSummary = document.getElementById('cart-summary');
const cartOrderHistorySection = document.getElementById('cart-order-history');
const cartOrderHistoryMessage = document.getElementById('cart-order-history-message');
const cartOrderHistoryList = document.getElementById('cart-order-history-list');
const orderSuccessDialog = document.getElementById('order-success-dialog');
const orderSuccessMessage = document.getElementById('order-success-message');
const orderSuccessCode = document.getElementById('order-success-code');
const shareOrderSuccessCodeButton = document.getElementById('share-order-success-code');
const actionConfirmDialog = document.getElementById('action-confirm-dialog');
const actionConfirmTitle = document.getElementById('action-confirm-title');
const actionConfirmMessage = document.getElementById('action-confirm-message');
const actionConfirmSubmit = document.getElementById('action-confirm-submit');
const cartSubtotal = document.getElementById('cart-subtotal');
const ordersView = document.getElementById('orders-view');
const cartCheckoutActions = document.getElementById('cart-checkout-actions');
const openCheckoutButton = document.getElementById('open-checkout');
const checkoutDialog = document.getElementById('checkout-dialog');
const checkoutForm = document.getElementById('checkout-form');
const checkoutMessage = document.getElementById('checkout-message');
const checkoutDeliveryFields = document.getElementById('delivery-address-field');
const checkoutCityInput = checkoutForm.elements.deliveryCity;
const checkoutStreetInput = checkoutForm.elements.deliveryStreetAddress;
const checkoutReceptionHelp = document.getElementById('checkout-reception-help');
const checkoutDeliveryFeeRow = document.getElementById('checkout-delivery-fee-row');
const checkoutSubtotal = document.getElementById('checkout-subtotal');
const checkoutTotal = document.getElementById('checkout-total');
const checkoutSubmitButton = document.getElementById('submit-order');
const ordersMessage = document.getElementById('orders-message');
const pendingOrdersList = document.getElementById('pending-orders-list');
const completedOrdersList = document.getElementById('completed-orders-list');
const cancelledOrdersList = document.getElementById('cancelled-orders-list');
const pendingOrdersEmpty = document.getElementById('pending-orders-empty');
const completedOrdersEmpty = document.getElementById('completed-orders-empty');
const cancelledOrdersEmpty = document.getElementById('cancelled-orders-empty');
const ordersSearchInput = document.getElementById('orders-search');
const ordersSearchNoResults = document.getElementById('orders-search-no-results');
const addProductToCartButton = document.getElementById('add-product-to-cart');
const addToCartLabel = document.getElementById('add-to-cart-label');
const addToCartMessage = document.getElementById('add-to-cart-message');
const productCartQuantity = document.getElementById('product-cart-quantity');
const createProductDialog = document.getElementById('create-product-dialog');
const createProductForm = document.getElementById('create-product-form');
const createProductMessage = document.getElementById('create-product-message');
const catalogSearchControl = document.getElementById('catalog-search-control');
const productSearch = document.getElementById('product-search');
const clearProductSearch = document.getElementById('clear-product-search');
const productSearchSuggestions = document.getElementById('product-search-suggestions');
const productSortButtons = [...document.querySelectorAll('[data-sort-mode]')];
const discountFilterButton = document.getElementById('discount-filter');
const catalogPriceRange = document.querySelector('.catalog-price-range');
const priceRangeSlider = document.getElementById('price-range-slider');
const minPriceThumb = document.getElementById('min-price-thumb');
const maxPriceThumb = document.getElementById('max-price-thumb');
const minPriceInput = document.getElementById('min-price-input');
const maxPriceInput = document.getElementById('max-price-input');
const catalogMessage = document.getElementById('catalog-message');
const catalogEmpty = document.getElementById('catalog-empty');
const catalogNoResults = document.getElementById('catalog-no-results');
const productGrid = document.getElementById('product-grid');
const loadMoreProductsButton = document.getElementById('load-more-products');
const catalogRecentlyViewed = document.getElementById('catalog-recently-viewed');
const catalogRecentlyViewedGrid = document.getElementById('catalog-recently-viewed-grid');
const recentlyViewed = document.getElementById('recently-viewed');
const recentlyViewedGrid = document.getElementById('recently-viewed-grid');
const recentlyViewedRails = [
  {
    section: catalogRecentlyViewed,
    grid: catalogRecentlyViewedGrid,
    previousButton: document.getElementById('catalog-recently-viewed-previous'),
    nextButton: document.getElementById('catalog-recently-viewed-next')
  },
  {
    section: recentlyViewed,
    grid: recentlyViewedGrid,
    previousButton: document.getElementById('recently-viewed-previous'),
    nextButton: document.getElementById('recently-viewed-next')
  }
];
const relatedProducts = document.getElementById('related-products');
const relatedProductGrid = document.getElementById('related-product-grid');
const productMessage = document.getElementById('product-message');
const productTitle = document.getElementById('product-title');
const productPrice = document.getElementById('product-price');
const productOriginalPrice = document.getElementById('product-original-price');
const productDiscountBadge = document.getElementById('product-discount-badge');
const productQuantity = document.getElementById('product-quantity');
const productDescription = document.getElementById('product-description');
const productSpecifications = document.getElementById('product-specifications');
const productAttributes = document.getElementById('product-attributes');
const mainProductImage = document.getElementById('main-product-image');
const mainImageFrame = document.getElementById('main-image-frame');
const mainImageButton = document.getElementById('main-image-button');
const noProductImage = document.getElementById('no-product-image');
const productThumbnails = document.getElementById('product-thumbnails');
const imageViewer = document.getElementById('image-viewer');
const imageViewerPhoto = document.getElementById('image-viewer-photo');
const imageViewerCounter = document.getElementById('image-viewer-counter');
const previousProductImage = document.getElementById('previous-product-image');
const nextProductImage = document.getElementById('next-product-image');
const editProductButton = document.getElementById('edit-product');
const deleteProductButton = document.getElementById('delete-product');
const editProductDialog = document.getElementById('edit-product-dialog');
const editProductForm = document.getElementById('edit-product-form');
const editProductMessage = document.getElementById('edit-product-message');
const existingProductImages = document.getElementById('existing-product-images');
const createProductAttributes = document.getElementById('create-product-attributes');
const editProductAttributes = document.getElementById('edit-product-attributes');
const addCreateAttributeButton = document.getElementById('add-create-attribute');
const addEditAttributeButton = document.getElementById('add-edit-attribute');
let products = [];
let currentProduct = null;
let canManageProducts = false;
let lowestProductPriceCents = 0;
let highestProductPriceCents = 0;
let selectedMinPriceCents = 0;
let selectedMaxPriceCents = 0;
let appliedSearchTerm = '';
const catalogPageSize = 16;
let visibleProductCount = catalogPageSize;
let lastCatalogFilterKey = null;
let catalogScrollPosition = 0;
let catalogStickyBarDocumentTop =
  catalogStickyBar.getBoundingClientRect().top + window.scrollY;
let activePriceThumb = null;
let activePricePointerId = null;
let currentGalleryIndex = 0;
let imageZoom = 1;
let imagePanX = 0;
let imagePanY = 0;
const activeImagePointers = new Map();
let activeImagePointer = null;
let imageDragStartX = 0;
let imageDragStartY = 0;
let imageDragOriginX = 0;
let imageDragOriginY = 0;
let pinchStartDistance = 0;
let pinchStartZoom = 1;
let shoppingCartItems = [];
const shoppingCartStorageKey = 'vitaload.vente.cart';
const lastOrderCodeStorageKey = 'vitaload.vente.last-order-code';
const orderCodesStorageKey = 'vitaload.vente.order-codes';
const recentlyViewedStorageKey = 'vitaload.vente.recently-viewed';
const searchHistoryStorageKey = 'vitaload.vente.search-history';
const commerceStorageKeys = [
  shoppingCartStorageKey,
  lastOrderCodeStorageKey,
  orderCodesStorageKey,
  recentlyViewedStorageKey,
  searchHistoryStorageKey
];
const accountCommerceDataKey = 'ventePreferences';
let accountCommercePreferences = null;
let accountCommercePreferencesLoaded = false;
let pendingLegacyOrderCode = null;
const pendingOrderCodeRemovals = new Set();
let accountCommerceSaveQueue = Promise.resolve();
let currentCheckoutRequestId = null;
let customerOrderHistory = [];
let orderHistoryRequestNumber = 0;
let actionConfirmationResolver = null;
let adminOrders = [];

document.getElementById('vente-year').textContent = new Date().getFullYear();

function normalizeOrderCode(value) {
  return typeof value === 'string' && /^VL-(?:[A-F0-9]{12}|[A-F0-9]{24})$/i.test(value)
    ? value.toUpperCase()
    : null;
}

function readLastOrderCode() {
  try {
    const savedCode = window.localStorage.getItem(lastOrderCodeStorageKey);
    if (!savedCode) return null;
    const code = normalizeOrderCode(savedCode);
    if (!code) throw new Error('Le code de la dernière commande est invalide.');
    return code;
  } catch (error) {
    console.error('Impossible de lire le code de la dernière commande :', error);
    return null;
  }
}

function normalizeOrderCodes(codes, lastOrderCode = null) {
  const normalizedCodes = [];
  const seenCodes = new Set();
  if (Array.isArray(codes)) {
    for (const value of codes) {
      const code = normalizeOrderCode(value);
      if (code && !seenCodes.has(code)) {
        normalizedCodes.push(code);
        seenCodes.add(code);
      }
    }
  }
  const lastCode = normalizeOrderCode(lastOrderCode);
  if (lastCode && !seenCodes.has(lastCode)) normalizedCodes.unshift(lastCode);
  else if (lastCode) {
    normalizedCodes.splice(normalizedCodes.indexOf(lastCode), 1);
    normalizedCodes.unshift(lastCode);
  }
  return normalizedCodes;
}

function readOrderCodes() {
  try {
    const storedCodes = JSON.parse(window.localStorage.getItem(orderCodesStorageKey) || '[]');
    if (!Array.isArray(storedCodes)) throw new Error('L’historique des commandes est invalide.');
    return normalizeOrderCodes(storedCodes, readLastOrderCode());
  } catch (error) {
    console.error('Impossible de lire l’historique des commandes :', error);
    return normalizeOrderCodes([], readLastOrderCode());
  }
}

function setMessage(element, message, isError = false) {
  window.VitaLoadUI.setMessage(element, message, isError);
}

function showActionConfirmation({ title, message, confirmLabel }) {
  if (actionConfirmationResolver) return Promise.resolve(false);
  actionConfirmTitle.textContent = title;
  actionConfirmMessage.textContent = message;
  actionConfirmSubmit.textContent = confirmLabel;
  return new Promise((resolve) => {
    actionConfirmationResolver = resolve;
    actionConfirmDialog.showModal();
  });
}

actionConfirmDialog.addEventListener('close', () => {
  if (!actionConfirmationResolver) return;
  const resolve = actionConfirmationResolver;
  actionConfirmationResolver = null;
  resolve(actionConfirmDialog.returnValue === 'confirm');
});

async function shareOrderCode(code) {
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ text: code });
      return 'shared';
    } catch (error) {
      if (error.name === 'AbortError' || typeof navigator.clipboard?.writeText !== 'function') {
        throw error;
      }
      console.warn('Le partage natif a échoué, copie du code à la place :', error);
    }
  }
  if (typeof navigator.clipboard?.writeText !== 'function') {
    throw new Error('Le partage et la copie du code ne sont pas disponibles sur cet appareil.');
  }
  await navigator.clipboard.writeText(code);
  return 'copied';
}

function formatPrice(priceCents) {
  return new Intl.NumberFormat('fr-CH', {
    style: 'currency',
    currency: 'CHF'
  }).format(priceCents / 100);
}

function readShoppingCart() {
  try {
    const storedItems = JSON.parse(window.localStorage.getItem(shoppingCartStorageKey) || '[]');
    if (!Array.isArray(storedItems)) throw new Error('Le panier enregistré est invalide.');
    const quantitiesByProduct = new Map();
    for (const item of storedItems) {
      if (
        !item ||
        typeof item.productId !== 'string' ||
        !Number.isSafeInteger(item.quantity) ||
        item.quantity < 1
      ) continue;
      quantitiesByProduct.set(
        item.productId,
        (quantitiesByProduct.get(item.productId) || 0) + item.quantity
      );
    }
    return [...quantitiesByProduct].map(([productId, quantity]) => ({ productId, quantity }));
  } catch (error) {
    console.error('Impossible de lire le panier :', error);
    return [];
  }
}

function writeLocalCommercePreferences() {
  let saved = true;
  const entries = [
    [shoppingCartStorageKey, accountCommercePreferences.cart],
    [recentlyViewedStorageKey, accountCommercePreferences.recentlyViewed],
    [searchHistoryStorageKey, accountCommercePreferences.searchHistory],
    [orderCodesStorageKey, accountCommercePreferences.orderCodes]
  ];
  for (const [key, value] of entries) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Impossible d’enregistrer la donnée locale ${key} :`, error);
      saved = false;
    }
  }
  try {
    if (accountCommercePreferences.lastOrderCode) {
      window.localStorage.setItem(lastOrderCodeStorageKey, accountCommercePreferences.lastOrderCode);
    } else {
      window.localStorage.removeItem(lastOrderCodeStorageKey);
    }
  } catch (error) {
    console.error(`Impossible d’enregistrer la donnée locale ${lastOrderCodeStorageKey} :`, error);
    saved = false;
  }
  return saved;
}

function clearLocalCommercePreferences() {
  let cleared = true;
  for (const key of commerceStorageKeys) {
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      console.error(`Impossible de supprimer la donnée locale ${key} :`, error);
      cleared = false;
    }
  }
  return cleared;
}

function persistCommercePreferences() {
  if (!accountCommercePreferencesLoaded || !accountCommercePreferences) return Promise.resolve(false);
  if (!panelAuth.getSessionId()) {
    return Promise.resolve(writeLocalCommercePreferences());
  }

  const snapshot = JSON.parse(JSON.stringify(accountCommercePreferences));
  accountCommerceSaveQueue = accountCommerceSaveQueue.then(() => panelAuth.request(
      `/vital/api/panel/data/${encodeURIComponent(accountCommerceDataKey)}`,
      { method: 'PUT', body: JSON.stringify({ value: snapshot }) }
    ))
    .then(() => {
      if (!clearLocalCommercePreferences()) {
        setMessage(
          cartMessage,
          'Les données sont enregistrées sur votre compte, mais une copie locale n’a pas pu être supprimée.',
          true
        );
        return true;
      }
      setMessage(cartMessage, '');
      return true;
    })
    .catch((error) => {
      console.error('Impossible de synchroniser les données de VitaLoad Vente avec le compte :', error);
      const message = 'La synchronisation du panier et de l’historique avec le compte a échoué. Les modifications ne sont pas enregistrées localement.';
      setMessage(cartMessage, message, true);
      setMessage(productView.hidden ? catalogMessage : productMessage, message, true);
      return false;
    });
  return accountCommerceSaveQueue;
}

function applyPendingLegacyOrderCode() {
  if (!pendingLegacyOrderCode || !accountCommercePreferences) return;
  accountCommercePreferences.lastOrderCode = pendingLegacyOrderCode;
  accountCommercePreferences.orderCodes = normalizeOrderCodes(
    accountCommercePreferences.orderCodes,
    pendingLegacyOrderCode
  );
  pendingLegacyOrderCode = null;
  persistCommercePreferences();
}

function rememberLegacyOrderCode(code) {
  pendingLegacyOrderCode = code;
  if (!panelAuth.getSessionId()) {
    try {
      window.localStorage.setItem(lastOrderCodeStorageKey, code);
      window.localStorage.setItem(
        orderCodesStorageKey,
        JSON.stringify(normalizeOrderCodes(readOrderCodes(), code))
      );
    } catch (error) {
      console.error('Impossible d’enregistrer le code de commande historique :', error);
    }
  }
  if (accountCommercePreferencesLoaded && accountCommercePreferences) {
    applyPendingLegacyOrderCode();
  }
}

async function forgetCustomerOrderCodes(codes) {
  const codesToForget = new Set(normalizeOrderCodes(codes));
  if (!codesToForget.size) return true;
  if (accountCommercePreferencesLoaded && accountCommercePreferences) {
    accountCommercePreferences.orderCodes = accountCommercePreferences.orderCodes
      .filter((savedCode) => !codesToForget.has(savedCode));
    if (codesToForget.has(accountCommercePreferences.lastOrderCode)) {
      accountCommercePreferences.lastOrderCode = accountCommercePreferences.orderCodes[0] || null;
    }
    return persistCommercePreferences();
  }

  if (panelAuth.getSessionId()) {
    for (const code of codesToForget) pendingOrderCodeRemovals.add(code);
    return true;
  }

  for (const code of codesToForget) pendingOrderCodeRemovals.add(code);
  const orderCodes = readOrderCodes().filter((savedCode) => !codesToForget.has(savedCode));
  try {
    window.localStorage.setItem(orderCodesStorageKey, JSON.stringify(orderCodes));
    if (codesToForget.has(readLastOrderCode())) {
      if (orderCodes.length) {
        window.localStorage.setItem(lastOrderCodeStorageKey, orderCodes[0]);
      } else {
        window.localStorage.removeItem(lastOrderCodeStorageKey);
      }
    }
    return true;
  } catch (error) {
    console.error('Impossible de retirer cette commande de l’historique local :', error);
    return false;
  }
}

function forgetCustomerOrderCode(code) {
  return forgetCustomerOrderCodes([code]);
}

function applyPendingOrderCodeRemovals() {
  if (!accountCommercePreferences || !pendingOrderCodeRemovals.size) return;
  accountCommercePreferences.orderCodes = accountCommercePreferences.orderCodes
    .filter((code) => !pendingOrderCodeRemovals.has(code));
  if (pendingOrderCodeRemovals.has(accountCommercePreferences.lastOrderCode)) {
    accountCommercePreferences.lastOrderCode = accountCommercePreferences.orderCodes[0] || null;
  }
  pendingOrderCodeRemovals.clear();
  persistCommercePreferences();
}

function normalizeAccountCommercePreferences(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const cart = Array.isArray(value.cart)
    ? value.cart.filter((item) =>
      item &&
      typeof item.productId === 'string' &&
      Number.isSafeInteger(item.quantity) &&
      item.quantity > 0 &&
      item.quantity <= 1_000_000 &&
      item.productId.length <= 200
    ).slice(0, 100)
    : [];
  const recentlyViewed = Array.isArray(value.recentlyViewed)
    ? [...new Set(value.recentlyViewed.filter((id) => typeof id === 'string'))].slice(0, 8)
    : [];
  const searchHistory = Array.isArray(value.searchHistory)
    ? [...new Set(value.searchHistory.filter((term) =>
      typeof term === 'string' && term.trim() && term.length <= 160
    ))].slice(0, 8)
    : [];
  return {
    cart,
    recentlyViewed,
    searchHistory,
    lastOrderCode: normalizeOrderCode(value.lastOrderCode),
    orderCodes: normalizeOrderCodes(value.orderCodes, value.lastOrderCode)
  };
}

async function loadAccountCommercePreferences() {
  const localPreferences = {
    cart: readShoppingCart(),
    recentlyViewed: getRecentlyViewedIds(),
    searchHistory: getSearchHistory(),
    lastOrderCode: readLastOrderCode(),
    orderCodes: readOrderCodes()
  };
  const sessionId = panelAuth.getSessionId();
  if (!sessionId) {
    accountCommercePreferences = localPreferences;
    accountCommercePreferencesLoaded = true;
    applyPendingLegacyOrderCode();
    applyPendingOrderCodeRemovals();
    shoppingCartItems = accountCommercePreferences.cart;
    renderShoppingCart();
    return;
  }

  const hasLocalCommerceData = localPreferences.cart.length > 0 ||
    localPreferences.recentlyViewed.length > 0 ||
    localPreferences.searchHistory.length > 0 ||
    localPreferences.orderCodes.length > 0 ||
    Boolean(localPreferences.lastOrderCode);

  try {
    const response = await panelAuth.request('/vital/api/panel/data');
    const savedPreferences = normalizeAccountCommercePreferences(
      response.data?.[accountCommerceDataKey]
    );
    accountCommercePreferences = savedPreferences
      ? {
          ...savedPreferences,
          lastOrderCode: savedPreferences.lastOrderCode || localPreferences.lastOrderCode,
          orderCodes: normalizeOrderCodes(
            [...savedPreferences.orderCodes, ...localPreferences.orderCodes],
            savedPreferences.lastOrderCode || localPreferences.lastOrderCode
          )
        }
      : localPreferences;
    accountCommercePreferencesLoaded = true;
    applyPendingLegacyOrderCode();
    applyPendingOrderCodeRemovals();
    shoppingCartItems = accountCommercePreferences.cart;
    renderShoppingCart();
    if (!savedPreferences || hasLocalCommerceData) {
      await persistCommercePreferences();
    } else if (!clearLocalCommercePreferences()) {
      setMessage(
        catalogMessage,
        'Les données du compte sont chargées, mais une copie locale n’a pas pu être supprimée.',
        true
      );
    }
  } catch (error) {
    console.error('Impossible de charger les données VitaLoad Vente du compte :', error);
    accountCommercePreferences = localPreferences;
    accountCommercePreferencesLoaded = true;
    applyPendingLegacyOrderCode();
    applyPendingOrderCodeRemovals();
    shoppingCartItems = accountCommercePreferences.cart;
    renderShoppingCart();
    setMessage(
      catalogMessage,
      'Impossible de charger les données du compte. Les données déjà présentes sur cet appareil sont utilisées en mémoire seulement.',
      true
    );
  }
}

function saveShoppingCart(items) {
  shoppingCartItems = items;
  if (accountCommercePreferences) accountCommercePreferences.cart = items;
  renderShoppingCart();
  return persistCommercePreferences();
}

function updateCartBadge() {
  const totalQuantity = shoppingCartItems.reduce((total, item) => total + item.quantity, 0);
  cartItemCount.textContent = String(totalQuantity);
  cartItemCount.hidden = totalQuantity === 0;
  openCartButton.setAttribute(
    'aria-label',
    totalQuantity
      ? `Ouvrir le panier, ${totalQuantity} article${totalQuantity === 1 ? '' : 's'}`
      : 'Ouvrir le panier'
  );
}

function makeCartActionButton(action, productId, label, text = '') {
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.cartAction = action;
  button.dataset.productId = productId;
  button.setAttribute('aria-label', label);
  if (action === 'remove') {
    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('aria-hidden', 'true');
    icon.setAttribute('focusable', 'false');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6m5 5v6m4-6v6');
    icon.append(path);
    button.append(icon);
  } else {
    button.textContent = text;
  }
  return button;
}

function makeShoppingCartItem(item) {
  const product = products.find((entry) => entry.id === item.productId);
  const productTitleText = product?.title || 'Produit indisponible';
  const unitPriceCents = product
    ? Number(product.finalPriceCents ?? product.priceCents)
    : null;
  const row = document.createElement('article');
  row.className = 'cart-item';
  row.setAttribute('role', 'listitem');

  const imageLink = document.createElement('a');
  imageLink.className = 'cart-item-image-link';
  imageLink.href = buildProductUrl(item.productId);
  imageLink.target = '_blank';
  imageLink.rel = 'noopener noreferrer';
  imageLink.setAttribute('aria-label', `Ouvrir ${productTitleText} dans un nouvel onglet`);
  if (product?.images?.length) {
    const image = document.createElement('img');
    image.className = 'cart-item-image';
    image.src = productImageUrl(product.id, product.images[0].id);
    image.alt = productTitleText;
    image.loading = 'lazy';
    imageLink.append(image);
  } else {
    imageLink.classList.add('is-placeholder');
    imageLink.textContent = 'Image indisponible';
  }

  const info = document.createElement('div');
  info.className = 'cart-item-info';
  const title = document.createElement('a');
  title.className = 'cart-item-title';
  title.href = imageLink.href;
  title.target = '_blank';
  title.rel = 'noopener noreferrer';
  title.textContent = productTitleText;
  const heading = document.createElement('h3');
  heading.append(title);
  const price = document.createElement('p');
  price.textContent = Number.isFinite(unitPriceCents)
    ? `${formatPrice(unitPriceCents)} l’unité`
    : 'Produit indisponible';
  info.append(heading, price);

  const controls = document.createElement('div');
  controls.className = 'cart-item-controls';
  const decreaseButton = makeCartActionButton(
    'decrease',
    item.productId,
    `Retirer une unité de ${productTitleText}`,
    '−'
  );
  decreaseButton.disabled = item.quantity <= 1;
  controls.append(decreaseButton);
  const quantity = document.createElement('span');
  quantity.className = 'cart-item-quantity';
  quantity.textContent = String(item.quantity);
  quantity.setAttribute('aria-label', `Quantité : ${item.quantity}`);
  controls.append(quantity);

  const stock = Number(product?.quantity ?? 0);
  const increaseButton = makeCartActionButton(
    'increase',
    item.productId,
    `Ajouter une unité de ${productTitleText}`,
    '+'
  );
  increaseButton.disabled = !product || !Number.isSafeInteger(stock) || item.quantity >= stock;
  controls.append(increaseButton);
  controls.append(
    makeCartActionButton('remove', item.productId, `Supprimer ${productTitleText} du panier`)
  );

  const lineTotal = document.createElement('p');
  lineTotal.className = 'cart-item-total';
  lineTotal.textContent = Number.isFinite(unitPriceCents)
    ? formatPrice(unitPriceCents * item.quantity)
    : '—';
  row.append(imageLink, info, controls, lineTotal);
  return row;
}

function renderShoppingCart() {
  updateCartBadge();
  let subtotalCents = 0;
  for (const item of shoppingCartItems) {
    const product = products.find((entry) => entry.id === item.productId);
    if (product) subtotalCents += Number(product.finalPriceCents ?? product.priceCents) * item.quantity;
  }
  cartItemsList.replaceChildren(...shoppingCartItems.map(makeShoppingCartItem));
  cartEmptyMessage.hidden = shoppingCartItems.length > 0;
  cartSummary.hidden = shoppingCartItems.length === 0;
  cartCheckoutActions.hidden = shoppingCartItems.length === 0;
  cartSubtotal.textContent = formatPrice(subtotalCents);
  updateCheckoutTotals();
  updateAddToCartButton();
}

function makeCustomerOrderCard(order) {
  const card = document.createElement('article');
  card.className = 'order-card';
  card.setAttribute('role', 'listitem');

  const heading = document.createElement('div');
  heading.className = 'order-card-heading';
  const identity = document.createElement('div');
  const code = document.createElement('h3');
  code.textContent = order.code;
  const status = document.createElement('span');
  status.className = `order-status-badge${order.status === 'cancelled' ? ' is-cancelled' : ''}${order.status === 'completed' ? ' is-completed' : ''}`;
  status.textContent = order.status === 'cancelled'
    ? 'Annulée'
    : order.status === 'completed'
      ? 'Faite'
      : 'En cours';
  identity.append(code, status);

  const actions = document.createElement('div');
  actions.className = 'cart-order-actions';
  const copyButton = document.createElement('button');
  copyButton.type = 'button';
  copyButton.className = 'vl-button vl-button-secondary';
  copyButton.dataset.orderAction = 'share';
  copyButton.dataset.orderCode = order.code;
  copyButton.textContent = 'Partager le code';
  actions.append(copyButton);
  if (order.status === 'pending') {
    const cancelButton = document.createElement('button');
    cancelButton.type = 'button';
    cancelButton.className = 'vl-button vl-button-danger';
    cancelButton.dataset.orderAction = 'cancel';
    cancelButton.dataset.orderCode = order.code;
    cancelButton.textContent = 'Annuler la commande';
    actions.append(cancelButton);
  }
  heading.append(identity, actions);

  const fulfillment = document.createElement('div');
  fulfillment.className = 'order-card-details';
  const fulfillmentText = document.createElement('p');
  fulfillmentText.textContent = order.fulfillment === 'delivery'
    ? `Livraison · ${order.deliveryAddress || 'Adresse non disponible'} · Paiement en espèces.`
    : 'Retrait sur place à Boudry · Paiement en espèces.';
  fulfillment.append(fulfillmentText);

  const items = document.createElement('div');
  items.className = 'order-card-items cart-items';
  items.setAttribute('role', 'list');
  items.setAttribute('aria-label', `Articles de la commande ${order.code}`);
  items.replaceChildren(...order.items.map(makeOrderProductRow));

  const summary = document.createElement('div');
  summary.className = 'order-summary-lines';
  const subtotal = document.createElement('div');
  subtotal.className = 'order-summary-line';
  const subtotalLabel = document.createElement('span');
  subtotalLabel.textContent = 'Sous-total';
  const subtotalValue = document.createElement('strong');
  subtotalValue.textContent = formatPrice(order.subtotalCents);
  subtotal.append(subtotalLabel, subtotalValue);
  summary.append(subtotal);

  if (order.deliveryFeeCents > 0) {
    const delivery = document.createElement('div');
    delivery.className = 'order-summary-line';
    const deliveryLabel = document.createElement('span');
    deliveryLabel.textContent = 'Livraison';
    const deliveryValue = document.createElement('strong');
    deliveryValue.textContent = formatPrice(order.deliveryFeeCents);
    delivery.append(deliveryLabel, deliveryValue);
    summary.append(delivery);
  }

  const total = document.createElement('div');
  total.className = 'order-summary-line order-summary-total';
  const totalLabel = document.createElement('span');
  totalLabel.textContent = 'Total à payer en espèces';
  const totalValue = document.createElement('strong');
  totalValue.textContent = formatPrice(order.totalCents);
  total.append(totalLabel, totalValue);
  summary.append(total);
  card.append(heading, fulfillment, items, summary);
  return card;
}

function renderCustomerOrderHistory() {
  cartOrderHistoryList.replaceChildren(...customerOrderHistory.map(makeCustomerOrderCard));
}

async function loadCustomerOrderHistory() {
  const requestNumber = ++orderHistoryRequestNumber;
  const orderCodes = normalizeOrderCodes(
    accountCommercePreferences?.orderCodes || readOrderCodes(),
    accountCommercePreferences?.lastOrderCode || readLastOrderCode()
  );
  customerOrderHistory = [];
  cartOrderHistoryList.replaceChildren();
  cartOrderHistorySection.hidden = orderCodes.length === 0;
  setMessage(cartOrderHistoryMessage, '');
  if (!orderCodes.length) return;

  setMessage(cartOrderHistoryMessage, 'Chargement de tes commandes…');
  const results = await Promise.all(orderCodes.map(async (code) => {
    try {
      const response = await fetch(window.config.getApiUrl(
        `/vital/api/vente/orders/${encodeURIComponent(code)}`
      ));
      let data;
      try {
        data = await response.json();
      } catch (error) {
        throw new Error('Le serveur a renvoyé une réponse de commande invalide.', { cause: error });
      }
      if (!response.ok) throw new Error(data.error || 'Impossible de charger cette commande.');
      if (
        !data.order ||
        data.order.code !== code ||
        !Array.isArray(data.order.items) ||
        !['pending', 'completed', 'cancelled'].includes(data.order.status)
      ) {
        throw new Error('Le serveur a renvoyé des informations de commande invalides.');
      }
      return { order: data.order };
    } catch (error) {
      console.error(`Impossible de charger la commande ${code} :`, error);
      return { code, error };
    }
  }));
  if (requestNumber !== orderHistoryRequestNumber || cartView.hidden) return;

  const loadedOrders = results
    .filter((result) => result.order)
    .map((result) => result.order);
  const cancelledCodes = loadedOrders
    .filter((order) => order.status === 'cancelled')
    .map((order) => order.code);
  customerOrderHistory = loadedOrders.filter((order) => order.status !== 'cancelled');
  if (cancelledCodes.length && !await forgetCustomerOrderCodes(cancelledCodes)) {
    console.error('Impossible de retirer les commandes annulées de l’historique sauvegardé.');
  }
  if (requestNumber !== orderHistoryRequestNumber || cartView.hidden) return;

  customerOrderHistory.sort((left, right) => {
    const leftCreatedAt = Number(left.createdAt) || Date.parse(left.createdAt) || 0;
    const rightCreatedAt = Number(right.createdAt) || Date.parse(right.createdAt) || 0;
    return rightCreatedAt - leftCreatedAt;
  });
  renderCustomerOrderHistory();
  const failedCount = results.filter((result) => !result.order).length;
  cartOrderHistorySection.hidden = customerOrderHistory.length === 0 && failedCount === 0;
  const successCount = customerOrderHistory.length;
  const message = failedCount
    ? `${successCount} commande${successCount === 1 ? '' : 's'} chargée${successCount === 1 ? '' : 's'}. ${failedCount} commande${failedCount === 1 ? '' : 's'} n’ont pas pu être chargée${failedCount === 1 ? '' : 's'}. Recharge la page pour réessayer.`
    : '';
  setMessage(cartOrderHistoryMessage, message, failedCount > 0);
}

function makeOrderProductRow(item) {
  const product = products.find((entry) => entry.id === item.productId);
  const row = document.createElement('article');
  row.className = 'cart-item order-item';
  row.setAttribute('role', 'listitem');

  const imageData = product?.images?.find((image) => image.id === item.imageId) || product?.images?.[0];
  const imageLink = document.createElement(product ? 'a' : 'div');
  imageLink.className = 'cart-item-image-link';
  if (product) {
    imageLink.href = buildProductUrl(item.productId);
    imageLink.target = '_blank';
    imageLink.rel = 'noopener noreferrer';
    imageLink.setAttribute('aria-label', `Ouvrir ${item.title} dans un nouvel onglet`);
  }
  if (imageData) {
    const image = document.createElement('img');
    image.className = 'cart-item-image';
    image.src = productImageUrl(item.productId, imageData.id);
    image.alt = item.title;
    image.loading = 'lazy';
    imageLink.append(image);
  } else {
    imageLink.classList.add('is-placeholder');
    imageLink.textContent = 'Image indisponible';
  }

  const info = document.createElement('div');
  info.className = 'cart-item-info';
  const title = document.createElement(product ? 'a' : 'span');
  title.className = 'cart-item-title';
  title.textContent = item.title;
  if (product) {
    title.href = imageLink.href;
    title.target = '_blank';
    title.rel = 'noopener noreferrer';
  }
  const heading = document.createElement('h3');
  heading.append(title);
  const price = document.createElement('p');
  price.textContent = `${formatPrice(item.unitPriceCents)} l’unité · Quantité : ${item.quantity}`;
  info.append(heading, price);

  const lineTotal = document.createElement('p');
  lineTotal.className = 'cart-item-total';
  lineTotal.textContent = formatPrice(item.unitPriceCents * item.quantity);
  row.append(imageLink, info, lineTotal);
  return row;
}

function updateCheckoutTotals() {
  const fulfillment = checkoutForm.querySelector('input[name="fulfillment"]:checked')?.value || 'pickup';
  const subtotalCents = shoppingCartItems.reduce((total, item) => {
    const product = products.find((entry) => entry.id === item.productId);
    if (!product) return total;
    return total + Number(product.finalPriceCents ?? product.priceCents) * item.quantity;
  }, 0);
  const deliveryFeeCents = fulfillment === 'delivery' ? 600 : 0;
  const isDelivery = fulfillment === 'delivery';
  checkoutDeliveryFields.hidden = !isDelivery;
  checkoutCityInput.required = isDelivery;
  checkoutStreetInput.required = isDelivery;
  checkoutDeliveryFeeRow.hidden = fulfillment !== 'delivery';
  checkoutSubtotal.textContent = formatPrice(subtotalCents);
  checkoutTotal.textContent = formatPrice(subtotalCents + deliveryFeeCents);
  checkoutReceptionHelp.textContent = isDelivery
    ? 'Après ta commande, envoie-moi ton code sur Snapchat et indique-moi quand tu es disponible pour recevoir la livraison.'
    : 'Après ta commande, envoie-moi ton code sur Snapchat et indique-moi quand tu es disponible pour venir la récupérer à Boudry.';
}

function renderOrderList(orders) {
  const orderLists = {
    pending: pendingOrdersList,
    completed: completedOrdersList,
    cancelled: cancelledOrdersList
  };
  for (const list of Object.values(orderLists)) list.replaceChildren();

  const searchTerm = ordersSearchInput.value.trim().toUpperCase();
  const matchingOrders = orders.filter((order) => String(order.code || '').toUpperCase().includes(searchTerm));
  for (const order of matchingOrders) {
    const list = orderLists[order.status];
    if (!list) throw new Error('Le serveur a renvoyé un statut de commande invalide.');

    const card = document.createElement('article');
    card.className = 'order-card';

    const heading = document.createElement('div');
    heading.className = 'order-card-heading';
    const code = document.createElement('h3');
    code.textContent = order.code;
    const date = document.createElement('p');
    const createdAt = new Date(order.createdAt);
    date.textContent = Number.isFinite(createdAt.getTime())
      ? createdAt.toLocaleString('fr-CH')
      : 'Date inconnue';
    const state = document.createElement('span');
    state.className = `order-status-badge${order.status === 'cancelled' ? ' is-cancelled' : ''}${order.status === 'completed' ? ' is-completed' : ''}`;
    state.textContent = order.status === 'cancelled'
      ? 'Annulée'
      : order.status === 'completed'
        ? 'Faite'
        : 'En cours';
    const headingInfo = document.createElement('div');
    headingInfo.append(code, state);
    heading.append(headingInfo, date);

    const details = document.createElement('div');
    details.className = 'order-card-details';
    const fulfillment = document.createElement('p');
    fulfillment.textContent = order.fulfillment === 'delivery'
      ? 'Livraison'
      : 'Retrait sur place à Boudry';
    const payment = document.createElement('p');
    payment.textContent = 'Paiement en espèces';
    details.append(fulfillment, payment);
    if (order.deliveryAddress) {
      const address = document.createElement('p');
      address.className = 'order-card-address';
      address.textContent = `Adresse : ${order.deliveryAddress}`;
      details.append(address);
    }

    const items = document.createElement('div');
    items.className = 'order-card-items';
    for (const item of order.items) {
      items.append(makeOrderProductRow(item));
    }

    const total = document.createElement('p');
    total.className = 'order-card-total';
    const deliveryLabel = order.deliveryFeeCents > 0
      ? ` (dont ${formatPrice(order.deliveryFeeCents)} de livraison)`
      : '';
    total.textContent = `Total : ${formatPrice(order.totalCents)}${deliveryLabel}`;
    card.append(heading, details, items, total);
    if (order.status === 'pending') {
      const completeButton = document.createElement('button');
      completeButton.className = 'vl-button vl-button-secondary order-complete-button';
      completeButton.type = 'button';
      completeButton.dataset.completeOrder = order.code;
      completeButton.textContent = 'Marquer comme faite';
      card.append(completeButton);
    }
    list.append(card);
  }

  const hasSearch = Boolean(searchTerm);
  ordersSearchNoResults.hidden = !hasSearch || matchingOrders.length > 0;
  for (const [list, emptyMessage] of [
    [pendingOrdersList, pendingOrdersEmpty],
    [completedOrdersList, completedOrdersEmpty],
    [cancelledOrdersList, cancelledOrdersEmpty]
  ]) {
    emptyMessage.hidden = hasSearch || list.childElementCount > 0;
  }
}

async function loadAdminOrders() {
  for (const list of [pendingOrdersList, completedOrdersList, cancelledOrdersList]) {
    list.replaceChildren();
  }
  for (const emptyMessage of [pendingOrdersEmpty, completedOrdersEmpty, cancelledOrdersEmpty]) {
    emptyMessage.hidden = true;
  }
  setMessage(ordersMessage, 'Chargement des commandes…');
  try {
    const response = await panelAuth.request('/vital/api/panel/vente/orders');
    if (!Array.isArray(response.orders)) {
      throw new Error('Le serveur a renvoyé une liste de commandes invalide.');
    }
    adminOrders = response.orders;
    renderOrderList(adminOrders);
    setMessage(ordersMessage, '');
  } catch (error) {
    console.error('Impossible de charger les commandes :', error);
    setMessage(ordersMessage, error.message || 'Impossible de charger les commandes.', true);
  }
}

async function markOrderComplete(code, button) {
  button.disabled = true;
  try {
    const response = await panelAuth.request(
      `/vital/api/panel/vente/orders/${encodeURIComponent(code)}/complete`,
      { method: 'POST' }
    );
    if (!response.order || response.order.code !== code || response.order.status !== 'completed') {
      throw new Error('Le serveur n’a pas confirmé que la commande est faite.');
    }
    adminOrders = adminOrders.map((order) => order.code === code ? response.order : order);
    renderOrderList(adminOrders);
    setMessage(ordersMessage, `La commande ${code} a été déplacée dans « Commandes faites ».`);
  } catch (error) {
    console.error('Impossible de marquer la commande comme faite :', error);
    setMessage(ordersMessage, error.message || 'Impossible de marquer la commande comme faite.', true);
    button.disabled = false;
  }
}

function updateAddToCartButton() {
  const availableQuantity = Number(currentProduct?.quantity ?? 0);
  const quantityInCart = shoppingCartItems.find(
    (item) => item.productId === currentProduct?.id
  )?.quantity ?? 0;
  const remainingQuantity = Math.max(0, availableQuantity - quantityInCart);
  const selectedQuantity = Number(productCartQuantity.value);
  productCartQuantity.max = String(Math.max(1, remainingQuantity));
  if (!Number.isSafeInteger(selectedQuantity) || selectedQuantity < 1) {
    productCartQuantity.value = '1';
  } else if (selectedQuantity > remainingQuantity && remainingQuantity > 0) {
    productCartQuantity.value = String(remainingQuantity);
  }
  productCartQuantity.disabled = !currentProduct || remainingQuantity === 0;
  const requestedQuantity = Number(productCartQuantity.value);
  const canAdd = Boolean(currentProduct) &&
    Number.isSafeInteger(availableQuantity) &&
    remainingQuantity > 0 &&
    Number.isSafeInteger(requestedQuantity) &&
    requestedQuantity >= 1 &&
    requestedQuantity <= remainingQuantity;
  addProductToCartButton.disabled = !canAdd;
  addToCartLabel.textContent = !currentProduct
    ? 'Ajouter au panier'
    : availableQuantity <= 0
      ? 'Indisponible'
      : canAdd
        ? 'Ajouter au panier'
        : 'Stock maximum atteint';
}

async function addCurrentProductToCart() {
  if (!currentProduct) return;
  const existingItem = shoppingCartItems.find((item) => item.productId === currentProduct.id);
  const availableQuantity = Number(currentProduct.quantity ?? 0);
  const requestedQuantity = Number(productCartQuantity.value);
  if (!Number.isSafeInteger(availableQuantity) || availableQuantity < 1) {
    setMessage(addToCartMessage, 'Ce produit n’est pas disponible.', true);
    return;
  }
  if (
    !Number.isSafeInteger(requestedQuantity) ||
    requestedQuantity < 1 ||
    requestedQuantity > availableQuantity - (existingItem?.quantity || 0)
  ) {
    setMessage(addToCartMessage, 'La quantité choisie dépasse le stock disponible.', true);
    return;
  }
  const nextItems = existingItem
    ? shoppingCartItems.map((item) => (
      item.productId === currentProduct.id
        ? { ...item, quantity: item.quantity + requestedQuantity }
        : item
    ))
    : [...shoppingCartItems, { productId: currentProduct.id, quantity: requestedQuantity }];
  if (!await saveShoppingCart(nextItems)) {
    setMessage(addToCartMessage, 'Impossible d’enregistrer le panier sur cet appareil.', true);
    return;
  }
  setMessage(addToCartMessage, 'Produit ajouté au panier.');
}

async function handleShoppingCartAction(event) {
  const actionButton = event.target instanceof Element
    ? event.target.closest('button[data-cart-action]')
    : null;
  if (!actionButton) return;
  const { cartAction, productId } = actionButton.dataset;
  const item = shoppingCartItems.find((entry) => entry.productId === productId);
  if (!item) return;

  let nextItems = shoppingCartItems;
  if (cartAction === 'remove') {
    nextItems = shoppingCartItems.filter((entry) => entry.productId !== productId);
  } else if (cartAction === 'decrease' && item.quantity > 1) {
    nextItems = shoppingCartItems.map((entry) => (
      entry.productId === productId
        ? { ...entry, quantity: entry.quantity - 1 }
        : entry
    ));
  } else if (cartAction === 'increase') {
    const product = products.find((entry) => entry.id === productId);
    const stock = Number(product?.quantity ?? 0);
    if (!product || !Number.isSafeInteger(stock) || item.quantity >= stock) return;
    nextItems = shoppingCartItems.map((entry) => (
      entry.productId === productId
        ? { ...entry, quantity: entry.quantity + 1 }
        : entry
    ));
  }

  if (!await saveShoppingCart(nextItems)) {
    setMessage(cartMessage, 'Impossible d’enregistrer le panier sur cet appareil.', true);
    return;
  }
  setMessage(cartMessage, '');
  const nextFocusTarget = [...cartItemsList.querySelectorAll('button[data-cart-action]')].find(
    (button) => button.dataset.productId === productId && button.dataset.cartAction === cartAction
  );
  (nextFocusTarget || continueShoppingButton).focus();
}

function productImageUrl(productId, imageId) {
  const route = `/vital/api/vente/products/${encodeURIComponent(productId)}` +
    `/images/${encodeURIComponent(imageId)}`;
  return window.config.getApiUrl(route);
}

async function checkProductAccess() {
  const sessionId = panelAuth.getSessionId();
  if (!sessionId) return false;
  try {
    const response = await fetch(window.config.getApiUrl('/vital/api/panel/auth/session'), {
      headers: { 'X-Panel-Session': sessionId }
    });
    if (response.status === 401) {
      panelAuth.clearSession();
      return false;
    }
    if (!response.ok) throw new Error(`Impossible de vérifier les accès (${response.status}).`);
    const session = await response.json();
    return session.role === 'superadmin' || session.allowedSites?.includes('vente') === true;
  } catch (error) {
    console.error('Impossible de vérifier les droits du projet Vente :', error);
    return false;
  }
}

function getProductCardSignature(product) {
  return JSON.stringify([
    product.title,
    product.description,
    product.priceCents,
    product.finalPriceCents,
    product.discountPercent,
    product.images.map(({ id }) => id)
  ]);
}

function cancelProductCardAnimations(card) {
  if (typeof card.getAnimations !== 'function') return;
  card.getAnimations().forEach((animation) => animation.cancel());
}

function makeProductCard(product) {
  const link = document.createElement('a');
  link.className = 'product-card';
  link.dataset.productId = String(product.id);
  link.dataset.productCardSignature = getProductCardSignature(product);
  link.href = buildProductUrl(product.id);
  link.addEventListener('click', (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (!new URLSearchParams(window.location.search).has('product')) {
      saveCatalogScrollPosition();
    }
    history.pushState(
      { ...getCurrentHistoryState(), catalogScrollY: getCatalogScrollPosition() },
      '',
      link.href
    );
    renderRoute();
    window.scrollTo({ top: 0, behavior: 'instant' });
  });

  const imageFrame = document.createElement('div');
  imageFrame.className = 'product-card-image';
  if (product.images.length > 0) {
    const image = document.createElement('img');
    image.src = productImageUrl(product.id, product.images[0].id);
    image.alt = '';
    image.loading = 'lazy';
    imageFrame.append(image);
  } else {
    imageFrame.textContent = 'Image à venir';
  }
  if (product.discountPercent > 0) {
    const discountBadge = document.createElement('span');
    discountBadge.className = 'product-discount-badge product-card-discount';
    discountBadge.textContent = `−${product.discountPercent} %`;
    imageFrame.append(discountBadge);
  }

  const copy = document.createElement('div');
  copy.className = 'product-card-copy';
  const title = document.createElement('h2');
  title.className = 'product-card-title';
  title.textContent = product.title;
  const description = document.createElement('p');
  description.className = 'product-card-description';
  description.textContent = product.description || 'Aucune description disponible.';
  const price = document.createElement('div');
  price.className = 'product-card-price';
  if (product.discountPercent > 0) {
    const originalPrice = document.createElement('s');
    originalPrice.className = 'product-price-original';
    originalPrice.textContent = formatPrice(product.priceCents);
    price.append(originalPrice);
  }
  const currentPrice = document.createElement('span');
  currentPrice.className = 'product-price-current';
  currentPrice.textContent = formatPrice(product.finalPriceCents ?? product.priceCents);
  price.append(currentPrice);
  copy.append(title, description, price);
  link.append(imageFrame, copy);
  return link;
}

function renderCatalogCards(filteredProducts) {
  const canAnimate = typeof Element.prototype.animate === 'function' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const existingCards = new Map(
    [...productGrid.children].map((card) => [card.dataset.productId, card])
  );
  const nextProducts = new Map(
    filteredProducts.map((product) => [String(product.id), product])
  );

  for (const [productId, card] of existingCards) {
    const nextProduct = nextProducts.get(productId);
    const cardIsCurrent = nextProduct &&
      card.dataset.productCardSignature === getProductCardSignature(nextProduct);
    if (cardIsCurrent || card.dataset.exiting === 'true') continue;

    cancelProductCardAnimations(card);
    if (!canAnimate) {
      card.remove();
      continue;
    }

    card.dataset.exiting = 'true';
    const animation = card.animate(
      [
        { opacity: 1, transform: 'translateY(0) scale(1)' },
        { opacity: 0, transform: 'translateY(6px) scale(0.98)' }
      ],
      { duration: 180, easing: 'ease-in', fill: 'forwards' }
    );
    animation.onfinish = () => {
      if (card.dataset.exiting === 'true') card.remove();
    };
  }

  for (const product of filteredProducts) {
    const productId = String(product.id);
    const existingCard = existingCards.get(productId);
    const cardIsCurrent = existingCard &&
      existingCard.dataset.productCardSignature === getProductCardSignature(product);
    if (cardIsCurrent) {
      if (existingCard.dataset.exiting === 'true') {
        cancelProductCardAnimations(existingCard);
        delete existingCard.dataset.exiting;
      }
      existingCard.href = buildProductUrl(product.id);
      productGrid.append(existingCard);
      continue;
    }

    const card = makeProductCard(product);
    productGrid.append(card);
    if (canAnimate) {
      card.animate(
        [
          { opacity: 0, transform: 'translateY(8px) scale(0.98)' },
          { opacity: 1, transform: 'translateY(0) scale(1)' }
        ],
        { duration: 200, easing: 'ease-out' }
      );
    }
  }

  for (const card of [...productGrid.children]) {
    if (card.dataset.exiting === 'true') productGrid.append(card);
  }
}

function renderCatalog() {
  const query = normalizeSearch(appliedSearchTerm);
  const minPriceCents = selectedMinPriceCents;
  const maxPriceCents = selectedMaxPriceCents;
  const invalidRange = minPriceCents > maxPriceCents;

  const filteredProducts = products.filter((product) => {
    const searchableText = [
      product.title,
      product.description,
      ...(product.attributes || []).flatMap(({ label, value }) => [label, value])
    ].join(' ');
    const currentPrice = product.finalPriceCents ?? product.priceCents;
    return normalizeSearch(searchableText).includes(query) &&
      currentPrice >= minPriceCents &&
      currentPrice <= maxPriceCents &&
      (!isDiscountFilterActive() || product.discountPercent > 0);
  });
  const sortMode = getActiveSortMode();
  if (sortMode === 'newest') {
    filteredProducts.sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0));
  } else if (sortMode === 'price-ascending') {
    filteredProducts.sort((a, b) =>
      (a.finalPriceCents ?? a.priceCents) - (b.finalPriceCents ?? b.priceCents));
  } else if (sortMode === 'price-descending') {
    filteredProducts.sort((a, b) =>
      (b.finalPriceCents ?? b.priceCents) - (a.finalPriceCents ?? a.priceCents));
  } else if (sortMode === 'discount') {
    filteredProducts.sort((a, b) =>
      Number(b.discountPercent > 0) - Number(a.discountPercent > 0) ||
      b.discountPercent - a.discountPercent);
  }
  const filterKey = JSON.stringify([
    query,
    minPriceCents,
    maxPriceCents,
    sortMode,
    isDiscountFilterActive()
  ]);
  if (lastCatalogFilterKey !== null && lastCatalogFilterKey !== filterKey) {
    visibleProductCount = catalogPageSize;
  }
  lastCatalogFilterKey = filterKey;
  const visibleProducts = filteredProducts.slice(0, visibleProductCount);
  renderCatalogCards(visibleProducts);
  loadMoreProductsButton.hidden = visibleProducts.length >= filteredProducts.length;
  catalogEmpty.hidden = products.length > 0 || invalidRange;
  catalogNoResults.hidden = products.length === 0 || filteredProducts.length > 0;
  if (invalidRange) {
    setMessage(catalogMessage, 'La borne minimale doit rester inférieure à la borne maximale.', true);
  } else {
    setMessage(catalogMessage, '');
  }
}

function getActiveSortMode() {
  return productSortButtons.find((button) => button.getAttribute('aria-pressed') === 'true')
    ?.dataset.sortMode || 'random';
}

function isDiscountFilterActive() {
  return discountFilterButton.getAttribute('aria-pressed') === 'true';
}

function setActiveSortMode(sortMode) {
  for (const button of productSortButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.sortMode === sortMode));
  }
}

function configurePriceRange() {
  const prices = products
    .map((product) => Number(product.finalPriceCents ?? product.priceCents))
    .filter((price) => Number.isFinite(price) && price >= 0);
  lowestProductPriceCents = prices.length ? Math.min(...prices) : 0;
  highestProductPriceCents = prices.length ? Math.max(...prices) : 0;
  selectedMinPriceCents = lowestProductPriceCents;
  selectedMaxPriceCents = highestProductPriceCents;
  updatePriceRangeDisplay();
}

function updatePriceRangeDisplay() {
  const range = highestProductPriceCents - lowestProductPriceCents;
  const isRangeFiltered =
    selectedMinPriceCents > lowestProductPriceCents ||
    selectedMaxPriceCents < highestProductPriceCents;
  catalogPriceRange.classList.toggle('is-active', isRangeFiltered);
  const start = range > 0
    ? ((selectedMinPriceCents - lowestProductPriceCents) / range) * 100
    : 0;
  const end = range > 0
    ? ((selectedMaxPriceCents - lowestProductPriceCents) / range) * 100
    : 100;
  priceRangeSlider.style.setProperty('--range-start', `${start}%`);
  priceRangeSlider.style.setProperty('--range-end', `${end}%`);
  minPriceThumb.style.left = `${start}%`;
  maxPriceThumb.style.left = `${end}%`;
  minPriceInput.min = (lowestProductPriceCents / 100).toFixed(2);
  minPriceInput.max = (selectedMaxPriceCents / 100).toFixed(2);
  minPriceInput.value = (selectedMinPriceCents / 100).toFixed(2);
  maxPriceInput.min = (selectedMinPriceCents / 100).toFixed(2);
  maxPriceInput.max = (highestProductPriceCents / 100).toFixed(2);
  maxPriceInput.value = (selectedMaxPriceCents / 100).toFixed(2);
  minPriceThumb.setAttribute('aria-valuemin', (lowestProductPriceCents / 100).toFixed(2));
  minPriceThumb.setAttribute('aria-valuemax', (selectedMaxPriceCents / 100).toFixed(2));
  minPriceThumb.setAttribute('aria-valuenow', (selectedMinPriceCents / 100).toFixed(2));
  minPriceThumb.setAttribute('aria-valuetext', formatPrice(selectedMinPriceCents));
  maxPriceThumb.setAttribute('aria-valuemin', (selectedMinPriceCents / 100).toFixed(2));
  maxPriceThumb.setAttribute('aria-valuemax', (highestProductPriceCents / 100).toFixed(2));
  maxPriceThumb.setAttribute('aria-valuenow', (selectedMaxPriceCents / 100).toFixed(2));
  maxPriceThumb.setAttribute('aria-valuetext', formatPrice(selectedMaxPriceCents));
}

function updatePriceRangeFromPointer(clientX) {
  const bounds = priceRangeSlider.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (clientX - bounds.left) / bounds.width));
  const value = Math.round(
    lowestProductPriceCents + ratio * (highestProductPriceCents - lowestProductPriceCents)
  );
  updatePriceRangeValue(activePriceThumb, value);
}

function updatePriceRangeValue(thumb, value) {
  if (thumb === minPriceThumb) {
    selectedMinPriceCents = Math.max(
      lowestProductPriceCents,
      Math.min(value, selectedMaxPriceCents)
    );
  } else {
    selectedMaxPriceCents = Math.min(
      highestProductPriceCents,
      Math.max(value, selectedMinPriceCents)
    );
  }
  updatePriceRangeDisplay();
  updateCatalogUrl();
  renderCatalog();
}

function commitPriceRangeInput(input, thumb) {
  const enteredPrice = input.value.trim();
  if (!enteredPrice) {
    updatePriceRangeDisplay();
    return;
  }
  const price = Number(enteredPrice);
  if (!Number.isFinite(price) || price < 0) {
    updatePriceRangeDisplay();
    return;
  }
  updatePriceRangeValue(thumb, Math.round(price * 100));
}

function handlePriceThumbKeydown(event, thumb) {
  const currentValue = thumb === minPriceThumb
    ? selectedMinPriceCents
    : selectedMaxPriceCents;
  const lowerBound = thumb === minPriceThumb
    ? lowestProductPriceCents
    : selectedMinPriceCents;
  const upperBound = thumb === minPriceThumb
    ? selectedMaxPriceCents
    : highestProductPriceCents;
  const step = event.shiftKey ? 1000 : 100;
  let nextValue = currentValue;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') nextValue -= step;
  else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') nextValue += step;
  else if (event.key === 'PageDown') nextValue -= 1000;
  else if (event.key === 'PageUp') nextValue += 1000;
  else if (event.key === 'Home') nextValue = lowerBound;
  else if (event.key === 'End') nextValue = upperBound;
  else return;
  event.preventDefault();
  updatePriceRangeValue(thumb, Math.max(lowerBound, Math.min(nextValue, upperBound)));
}

function updateCatalogUrl(pushHistory = false, removeProduct = false, exitFullPageView = false) {
  const params = new URLSearchParams(window.location.search);
  const query = appliedSearchTerm;
  const minPriceCents = selectedMinPriceCents;
  const maxPriceCents = selectedMaxPriceCents;
  if (removeProduct) params.delete('product');
  if (exitFullPageView) {
    params.delete('cart');
    params.delete('order');
    params.delete('orders');
  }
  if (query) params.set('q', query);
  else params.delete('q');
  const sortMode = getActiveSortMode();
  if (sortMode === 'random') params.delete('sort');
  else params.set('sort', sortMode);
  if (isDiscountFilterActive()) params.set('discount', '1');
  else params.delete('discount');
  if (minPriceCents <= lowestProductPriceCents) params.delete('minPrice');
  else params.set('minPrice', (minPriceCents / 100).toFixed(2));
  if (maxPriceCents >= highestProductPriceCents) params.delete('maxPrice');
  else params.set('maxPrice', (maxPriceCents / 100).toFixed(2));

  const search = params.toString();
  const nextUrl = `${window.location.pathname}${search ? `?${search}` : ''}${window.location.hash}`;
  const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (nextUrl === currentUrl) return;
  if (pushHistory) history.pushState({}, '', nextUrl);
  else history.replaceState(history.state, '', nextUrl);
}

function buildProductUrl(productId) {
  const params = new URLSearchParams(window.location.search);
  params.delete('cart');
  params.delete('orders');
  params.delete('order');
  params.set('product', productId);
  return `${window.location.pathname}?${params.toString()}${window.location.hash}`;
}

function buildCartUrl() {
  const params = new URLSearchParams(window.location.search);
  params.delete('product');
  params.delete('orders');
  params.delete('order');
  params.set('cart', '1');
  const search = params.toString();
  return `${window.location.pathname}?${search}${window.location.hash}`;
}

function buildOrdersUrl() {
  return `${window.location.pathname}?orders=1`;
}

function buildCatalogUrl() {
  const params = new URLSearchParams(window.location.search);
  params.delete('product');
  params.delete('cart');
  params.delete('orders');
  params.delete('order');
  const search = params.toString();
  return `${window.location.pathname}${search ? `?${search}` : ''}${window.location.hash}`;
}

function getCurrentHistoryState() {
  return history.state && typeof history.state === 'object' ? history.state : {};
}

function getCatalogScrollPosition() {
  const savedPosition = Number(getCurrentHistoryState().catalogScrollY);
  return Number.isFinite(savedPosition) && savedPosition >= 0
    ? savedPosition
    : catalogScrollPosition;
}

function saveCatalogScrollPosition() {
  catalogScrollPosition = window.scrollY;
  history.replaceState(
    { ...getCurrentHistoryState(), catalogScrollY: catalogScrollPosition },
    '',
    window.location.href
  );
}

function syncCatalogControlsFromUrl() {
  const params = new URLSearchParams(window.location.search);
  let sort = params.get('sort') || 'random';
  const discountEnabled = params.get('discount') === '1' || sort === 'discount';
  if (sort === 'discount') sort = 'random';
  if (!productSortButtons.some((button) => button.dataset.sortMode === sort)) sort = 'random';
  setActiveSortMode(sort);
  discountFilterButton.setAttribute('aria-pressed', String(discountEnabled));
  const urlSearchTerm = params.get('q');
  const savedDraft = getSearchDraft();
  appliedSearchTerm = urlSearchTerm || '';
  productSearch.value = savedDraft?.pending
    ? savedDraft.value
    : urlSearchTerm ?? savedDraft?.value ?? '';
  if (!savedDraft?.pending) persistSearchDraft(productSearch.value, false);
  const minPrice = parsePriceParameter(params.get('minPrice'), lowestProductPriceCents);
  const maxPrice = parsePriceParameter(params.get('maxPrice'), highestProductPriceCents);
  if (minPrice > maxPrice) {
    selectedMinPriceCents = lowestProductPriceCents;
    selectedMaxPriceCents = highestProductPriceCents;
  } else {
    selectedMinPriceCents = Math.max(
      lowestProductPriceCents,
      Math.min(minPrice, highestProductPriceCents)
    );
    selectedMaxPriceCents = Math.min(
      highestProductPriceCents,
      Math.max(maxPrice, lowestProductPriceCents)
    );
  }
  updatePriceRangeDisplay();
  updateSearchClearButton();
  hideSearchSuggestions();
  updateCatalogUrl();
}

function parsePriceParameter(value, fallback) {
  if (value === null || !value.trim()) return fallback;
  const price = Number(value);
  return Number.isFinite(price) && price >= 0 ? Math.round(price * 100) : fallback;
}

function updateSearchClearButton() {
  clearProductSearch.hidden = !productSearch.value;
}

function updateCatalogControlsStickyState() {
  const stickyTop = Number.parseFloat(getComputedStyle(catalogStickyBar).top) || 0;
  const isStuck = window.scrollY >= catalogStickyBarDocumentTop - stickyTop;
  catalogStickyBar.classList.toggle('is-stuck', isStuck);
}

function refreshCatalogControlsStickyState() {
  if (window.scrollY === 0) {
    catalogStickyBarDocumentTop =
      catalogStickyBar.getBoundingClientRect().top + window.scrollY;
  }
  updateCatalogControlsStickyState();
}

function submitProductSearch() {
  appliedSearchTerm = productSearch.value.trim();
  persistSearchDraft(appliedSearchTerm, false);
  saveSearchTerm(appliedSearchTerm);
  hideSearchSuggestions();
  const params = new URLSearchParams(window.location.search);
  const viewingProduct = params.has('product');
  const viewingFullPage = params.has('cart') || params.has('order') || params.has('orders');
  updateCatalogUrl(true, viewingProduct || viewingFullPage, viewingFullPage);
  if (viewingProduct || viewingFullPage) renderRoute();
  else renderCatalog();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function getSearchDraft() {
  try {
    const savedDraft = window.localStorage.getItem('vitaload.vente.search-draft');
    if (savedDraft === null) return null;
    const draft = JSON.parse(savedDraft);
    if (typeof draft.value !== 'string' || typeof draft.pending !== 'boolean') {
      throw new Error('La recherche enregistrée est invalide.');
    }
    return draft;
  } catch (error) {
    console.error('Impossible de lire la recherche enregistrée :', error);
    return null;
  }
}

function persistSearchDraft(value, pending) {
  try {
    window.localStorage.setItem(
      'vitaload.vente.search-draft',
      JSON.stringify({ value, pending })
    );
  } catch (error) {
    console.error('Impossible d’enregistrer la recherche :', error);
  }
}

function getSearchHistory() {
  if (accountCommercePreferencesLoaded && accountCommercePreferences) {
    return accountCommercePreferences.searchHistory;
  }
  try {
    const historyItems = JSON.parse(window.localStorage.getItem('vitaload.vente.search-history') || '[]');
    if (!Array.isArray(historyItems)) throw new Error('L’historique des recherches est invalide.');
    return [...new Set(historyItems.filter((item) => typeof item === 'string' && item.trim()))].slice(0, 8);
  } catch (error) {
    console.error('Impossible de lire l’historique des recherches :', error);
    return [];
  }
}

function saveSearchTerm(value) {
  const term = value.trim();
  if (!term) return;
  const historyItems = getSearchHistory();
  const updatedHistory = [
    term,
    ...historyItems.filter((item) => normalizeSearch(item) !== normalizeSearch(term))
  ].slice(0, 8);
  if (accountCommercePreferences) accountCommercePreferences.searchHistory = updatedHistory;
  else if (!panelAuth.getSessionId()) {
    try {
      window.localStorage.setItem(searchHistoryStorageKey, JSON.stringify(updatedHistory));
    } catch (error) {
      console.error('Impossible d’enregistrer l’historique des recherches :', error);
    }
  }
  persistCommercePreferences();
}

function removeSearchTerm(value) {
  const updatedHistory = getSearchHistory()
    .filter((item) => normalizeSearch(item) !== normalizeSearch(value));
  if (accountCommercePreferences) accountCommercePreferences.searchHistory = updatedHistory;
  else if (!panelAuth.getSessionId()) {
    try {
      window.localStorage.setItem(searchHistoryStorageKey, JSON.stringify(updatedHistory));
    } catch (error) {
      console.error('Impossible de supprimer la recherche de l’historique :', error);
    }
  }
  persistCommercePreferences();
}

function hideSearchSuggestions() {
  productSearchSuggestions.hidden = true;
  catalogSearchControl.classList.remove('has-suggestions');
  productSearch.setAttribute('aria-expanded', 'false');
}

function renderSearchSuggestions(query = productSearch.value) {
  const normalizedQuery = normalizeSearch(query.trim());
  const historyItems = getSearchHistory();
  const titleSuggestions = normalizedQuery
    ? products.map((product) => product.title)
    : [];
  const suggestions = [...new Set([...historyItems, ...titleSuggestions]
    .filter((item) => !normalizedQuery || normalizeSearch(item).includes(normalizedQuery))
    .filter((item) => normalizeSearch(item) !== normalizedQuery))]
    .slice(0, 8);
  const historyLookup = new Set(historyItems.map(normalizeSearch));
  const options = suggestions.map((suggestion) => {
    const row = document.createElement('div');
    row.className = 'catalog-search-suggestion-row';
    row.setAttribute('role', 'listitem');

    const option = document.createElement('button');
    option.type = 'button';
    option.className = 'catalog-search-suggestion';
    option.textContent = suggestion;
    option.addEventListener('pointerdown', (event) => event.preventDefault());
    option.addEventListener('click', () => {
      productSearch.value = suggestion;
      updateSearchClearButton();
      submitProductSearch();
    });
    row.append(option);

    if (historyLookup.has(normalizeSearch(suggestion))) {
      row.classList.add('has-history-remove');
      const removeButton = document.createElement('button');
      removeButton.type = 'button';
      removeButton.className = 'catalog-search-history-remove';
      removeButton.setAttribute('aria-label', `Supprimer « ${suggestion} » de l’historique`);
      removeButton.textContent = '×';
      removeButton.addEventListener('pointerdown', (event) => event.preventDefault());
      removeButton.addEventListener('click', () => {
        removeSearchTerm(suggestion);
        renderSearchSuggestions();
        productSearch.focus();
      });
      row.append(removeButton);
    }

    return row;
  });
  productSearchSuggestions.replaceChildren(...options);
  productSearchSuggestions.hidden = options.length === 0;
  catalogSearchControl.classList.toggle('has-suggestions', options.length > 0);
  productSearch.setAttribute('aria-expanded', String(options.length > 0));
}

function shuffleProducts(productList) {
  const shuffled = [...productList];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function normalizeSearch(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('fr-CH');
}

function renderRelatedProducts(product) {
  const recommendations = products.filter((entry) => entry.id !== product.id).slice(0, 6);
  relatedProductGrid.replaceChildren(...recommendations.map(makeProductCard));
  relatedProducts.hidden = recommendations.length === 0;
}

function getRecentlyViewedIds() {
  if (accountCommercePreferencesLoaded && accountCommercePreferences) {
    return accountCommercePreferences.recentlyViewed;
  }
  try {
    const storedIds = JSON.parse(window.localStorage.getItem(recentlyViewedStorageKey) || '[]');
    if (!Array.isArray(storedIds)) throw new Error('La liste des produits consultés est invalide.');
    return [...new Set(storedIds.filter((id) => typeof id === 'string'))].slice(0, 8);
  } catch (error) {
    console.error('Impossible de lire les produits récemment consultés :', error);
    return [];
  }
}

function renderRecentlyViewed(product) {
  const productId = String(product.id);
  const viewedIds = getRecentlyViewedIds();
  const viewedProducts = getRecentlyViewedProducts(viewedIds, productId);
  renderRecentlyViewedRail(recentlyViewedRails[1], viewedProducts);
  const updatedIds = [productId, ...viewedIds.filter((id) => id !== productId)].slice(0, 8);
  if (accountCommercePreferences) accountCommercePreferences.recentlyViewed = updatedIds;
  else if (!panelAuth.getSessionId()) {
    try {
      window.localStorage.setItem(recentlyViewedStorageKey, JSON.stringify(updatedIds));
    } catch (error) {
      console.error('Impossible d’enregistrer les produits récemment consultés :', error);
    }
  }
  persistCommercePreferences();
}

function getRecentlyViewedProducts(viewedIds = getRecentlyViewedIds(), excludedProductId = null) {
  return viewedIds
    .filter((id) => id !== excludedProductId)
    .map((id) => products.find((entry) => String(entry.id) === id))
    .filter(Boolean);
}

function renderRecentlyViewedRail(rail, viewedProducts) {
  rail.grid.replaceChildren(...viewedProducts.map(makeProductCard));
  rail.grid.scrollLeft = 0;
  rail.section.hidden = viewedProducts.length === 0;
  updateRecentlyViewedRailControls(rail);
}

function renderCatalogRecentlyViewed() {
  renderRecentlyViewedRail(recentlyViewedRails[0], getRecentlyViewedProducts());
}

function updateRecentlyViewedRailControls(rail) {
  const maxScroll = rail.grid.scrollWidth - rail.grid.clientWidth;
  rail.previousButton.disabled = maxScroll <= 1 || rail.grid.scrollLeft <= 1;
  rail.nextButton.disabled = maxScroll <= 1 || rail.grid.scrollLeft >= maxScroll - 1;
}

function getRecentlyViewedScrollStep(rail) {
  const firstCard = rail.grid.firstElementChild;
  if (!firstCard) return 0;
  return firstCard.getBoundingClientRect().width +
    Number.parseFloat(getComputedStyle(rail.grid).columnGap);
}

function renderGallery(product) {
  productThumbnails.replaceChildren();
  const firstImage = product.images[0];
  if (!firstImage) {
    mainImageButton.hidden = true;
    mainProductImage.hidden = true;
    mainProductImage.removeAttribute('src');
    noProductImage.hidden = false;
    return;
  }

  noProductImage.hidden = true;
  mainImageButton.hidden = false;
  mainProductImage.hidden = false;

  for (const [index, imageData] of product.images.entries()) {
    const thumbnail = document.createElement('button');
    thumbnail.type = 'button';
    thumbnail.className = 'product-thumbnail';
    thumbnail.setAttribute('aria-label', `Afficher l’image ${index + 1}`);
    thumbnail.setAttribute('aria-current', String(index === 0));
    const image = document.createElement('img');
    image.src = productImageUrl(product.id, imageData.id);
    image.alt = '';
    image.loading = 'lazy';
    thumbnail.append(image);
    thumbnail.addEventListener('click', () => {
      selectGalleryImage(product, index);
    });
    productThumbnails.append(thumbnail);
  }
  selectGalleryImage(product, 0);
}

function renderProductAttributes(attributes) {
  const fragment = document.createDocumentFragment();
  for (const attribute of attributes) {
    const item = document.createElement('div');
    const label = document.createElement('dt');
    label.textContent = attribute.label;
    const value = document.createElement('dd');
    value.textContent = attribute.value;
    item.append(label, value);
    fragment.append(item);
  }
  productAttributes.replaceChildren(fragment);
  productSpecifications.hidden = attributes.length === 0;
}

function selectGalleryImage(product, index) {
  if (!product.images.length) return;
  currentGalleryIndex = (index + product.images.length) % product.images.length;
  const image = product.images[currentGalleryIndex];
  mainProductImage.src = productImageUrl(product.id, image.id);
  mainProductImage.alt = `${product.title}, image ${currentGalleryIndex + 1}`;
  for (const [thumbnailIndex, thumbnail] of [...productThumbnails.children].entries()) {
    thumbnail.setAttribute('aria-current', String(thumbnailIndex === currentGalleryIndex));
  }
  if (imageViewer.open) updateImageViewer(product);
}

function updateImageViewer(product) {
  const image = product.images[currentGalleryIndex];
  imageViewerPhoto.src = productImageUrl(product.id, image.id);
  imageViewerPhoto.alt = `${product.title}, image ${currentGalleryIndex + 1}`;
  imageViewerCounter.textContent = `${currentGalleryIndex + 1} / ${product.images.length}`;
  resetImageZoom();
}

function clampImagePan() {
  const maxPanX = imageViewerPhoto.clientWidth * (imageZoom - 1) / 2;
  const maxPanY = imageViewerPhoto.clientHeight * (imageZoom - 1) / 2;
  imagePanX = Math.max(-maxPanX, Math.min(maxPanX, imagePanX));
  imagePanY = Math.max(-maxPanY, Math.min(maxPanY, imagePanY));
}

function applyImageZoom() {
  imageViewerPhoto.style.transform =
    `translate(${imagePanX}px, ${imagePanY}px) scale(${imageZoom})`;
  imageViewerPhoto.classList.toggle('is-zoomed', imageZoom > 1);
}

function resetImageZoom() {
  imageZoom = 1;
  imagePanX = 0;
  imagePanY = 0;
  applyImageZoom();
}

function setImageZoom(nextZoom, clientX, clientY) {
  const boundedZoom = Math.max(1, Math.min(5, nextZoom));
  if (boundedZoom === imageZoom) return;
  const rect = imageViewerPhoto.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2 - imagePanX;
  const centerY = rect.top + rect.height / 2 - imagePanY;
  const anchorX = clientX - centerX;
  const anchorY = clientY - centerY;
  const scaleRatio = boundedZoom / imageZoom;
  imagePanX = anchorX - (anchorX - imagePanX) * scaleRatio;
  imagePanY = anchorY - (anchorY - imagePanY) * scaleRatio;
  imageZoom = boundedZoom;
  clampImagePan();
  applyImageZoom();
}

function lockPageScroll(scrollY) {
  document.body.style.setProperty('--product-dialog-scroll-offset', `-${scrollY}px`);
  document.documentElement.classList.add('product-dialog-open');
}

function unlockPageScroll() {
  const scrollY = Number.parseFloat(
    document.body.style.getPropertyValue('--product-dialog-scroll-offset')
  ) * -1;
  document.documentElement.classList.remove('product-dialog-open');
  document.body.style.removeProperty('--product-dialog-scroll-offset');
  window.scrollTo(0, Number.isFinite(scrollY) ? scrollY : 0);
}

function showProductDialog(dialog) {
  const scrollY = window.scrollY;
  dialog.showModal();
  lockPageScroll(scrollY);
}

function handleProductDialogClose() {
  if ([createProductDialog, editProductDialog, imageViewer].some((dialog) => dialog.open)) return;
  unlockPageScroll();
}

function openImageViewer(index = currentGalleryIndex) {
  if (!currentProduct?.images.length) return;
  selectGalleryImage(currentProduct, index);
  showProductDialog(imageViewer);
  updateImageViewer(currentProduct);
  previousProductImage.disabled = currentProduct.images.length < 2;
  nextProductImage.disabled = currentProduct.images.length < 2;
}

function renderProduct(product) {
  if (imageViewer.open) imageViewer.close();
  currentProduct = product;
  productTitle.textContent = product.title;
  productPrice.textContent = formatPrice(product.finalPriceCents ?? product.priceCents);
  productOriginalPrice.hidden = !(product.discountPercent > 0);
  productOriginalPrice.textContent = product.discountPercent > 0
    ? formatPrice(product.priceCents)
    : '';
  productDiscountBadge.hidden = !(product.discountPercent > 0);
  productDiscountBadge.textContent = product.discountPercent > 0
    ? `−${product.discountPercent} %`
    : '';
  productQuantity.textContent = `Quantité disponible : ${product.quantity ?? 0}`;
  productDescription.textContent = product.description || 'Aucune description disponible.';
  renderProductAttributes(product.attributes || []);
  renderGallery(product);
  renderRecentlyViewed(product);
  renderRelatedProducts(product);
  editProductButton.hidden = !canManageProducts;
  deleteProductButton.hidden = !canManageProducts;
  setMessage(addToCartMessage, '');
  updateAddToCartButton();
  setMessage(productMessage, '');
  document.title = `VitaLoad · ${product.title}`;
}

function renderRoute() {
  syncCatalogControlsFromUrl();
  let params = new URLSearchParams(window.location.search);
  if (params.has('order')) {
    const legacyOrderCode = normalizeOrderCode(params.get('order'));
    if (legacyOrderCode) rememberLegacyOrderCode(legacyOrderCode);
    history.replaceState(history.state, '', buildCartUrl());
    params = new URLSearchParams(window.location.search);
  }
  const isOrdersView = params.get('orders') === '1';
  const isCartView = !isOrdersView && params.get('cart') === '1';
  const isFullPageView = isOrdersView || isCartView;
  const productId = isFullPageView ? null : params.get('product');
  openCatalogFiltersButton.hidden = isFullPageView;
  catalogControls.classList.toggle('is-product-view', Boolean(productId));
  catalogControls.classList.toggle('is-cart-view', isFullPageView);
  catalogStickyBar.classList.toggle('is-product-view', Boolean(productId));
  catalogStickyBar.classList.toggle('is-cart-view', isFullPageView);
  catalogPageHeading.hidden = isFullPageView || Boolean(productId);
  cartView.hidden = !isCartView;
  ordersView.hidden = !isOrdersView;
  if (!isCartView) orderHistoryRequestNumber += 1;
  if (isFullPageView) {
    if (editProductDialog.open) editProductDialog.close();
    currentProduct = null;
    updateAddToCartButton();
    catalogView.hidden = true;
    productView.hidden = true;
    if (isOrdersView) {
      loadAdminOrders();
      document.title = 'VitaLoad · Commandes';
      return;
    }
    renderShoppingCart();
    loadCustomerOrderHistory();
    document.title = 'VitaLoad · Mon panier';
    return;
  }

  if (!productId) {
    if (editProductDialog.open) editProductDialog.close();
    currentProduct = null;
    updateAddToCartButton();
    renderCatalog();
    recentlyViewed.hidden = true;
    recentlyViewedGrid.replaceChildren();
    renderCatalogRecentlyViewed();
    catalogView.hidden = false;
    productView.hidden = true;
    document.title = 'VitaLoad · Vente';
    return;
  }

  catalogView.hidden = true;
  productView.hidden = false;
  const product = products.find((entry) => entry.id === productId);
  if (!product) {
    if (editProductDialog.open) editProductDialog.close();
    currentProduct = null;
    updateAddToCartButton();
    recentlyViewed.hidden = true;
    recentlyViewedGrid.replaceChildren();
    relatedProducts.hidden = true;
    relatedProductGrid.replaceChildren();
    catalogRecentlyViewed.hidden = true;
    catalogRecentlyViewedGrid.replaceChildren();
    editProductButton.hidden = true;
    deleteProductButton.hidden = true;
    productTitle.textContent = 'Produit introuvable';
    productPrice.textContent = '';
    productDescription.textContent = '';
    productSpecifications.hidden = true;
    productAttributes.replaceChildren();
    mainImageButton.hidden = true;
    mainProductImage.hidden = true;
    noProductImage.hidden = true;
    productThumbnails.replaceChildren();
    setMessage(productMessage, 'Ce produit n’existe pas ou a été supprimé.', true);
    document.title = 'VitaLoad · Produit introuvable';
    return;
  }
  if (editProductDialog.open && currentProduct?.id !== product.id) editProductDialog.close();
  renderProduct(product);
}

async function loadProducts() {
  const response = await fetch(window.config.getApiUrl('/vital/api/vente/products'));
  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('Le serveur a renvoyé une réponse invalide pour le catalogue.');
  }
  if (!response.ok) throw new Error(data.error || `Impossible de charger le catalogue (${response.status}).`);
  if (!Array.isArray(data.products)) throw new Error('Le serveur a renvoyé un catalogue invalide.');
  products = shuffleProducts(data.products);
  configurePriceRange();
  renderShoppingCart();
  renderCatalog();
  if (cartView.hidden) renderRoute();
  else renderCustomerOrderHistory();
}

function validateImageFiles(files, existingCount = 0, requireFiles = true) {
  if (requireFiles && !files.length) throw new Error('Sélectionne au moins une image.');
  if (files.length + existingCount > 8) throw new Error('Un produit peut contenir au maximum 8 images.');
  for (const file of files) {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      throw new Error(`Le format de « ${file.name} » n’est pas accepté. Utilise JPG, PNG ou WebP.`);
    }
    if (file.size === 0 || file.size > 6 * 1024 ** 2) {
      throw new Error(`« ${file.name} » doit peser entre 1 octet et 6 Mio.`);
    }
  }
}

function collectProductAttributes(container) {
  return [...container.querySelectorAll('.vente-attribute-row')].map((row) => ({
    label: row.querySelector('[data-attribute-label]').value.trim(),
    value: row.querySelector('[data-attribute-value]').value.trim()
  }));
}

function updateAttributeAddButton(container, button) {
  button.disabled = container.children.length >= 30;
}

function addProductAttribute(container, button, attribute = { label: '', value: '' }) {
  if (container.children.length >= 30) return;

  const row = document.createElement('div');
  row.className = 'vente-attribute-row';
  const labelField = document.createElement('label');
  labelField.className = 'vente-attribute-field';
  const labelText = document.createElement('span');
  labelText.textContent = 'Nom du champ';
  const labelInput = document.createElement('input');
  labelInput.className = 'vl-input';
  labelInput.type = 'text';
  labelInput.maxLength = 60;
  labelInput.required = true;
  labelInput.autocomplete = 'off';
  labelInput.dataset.attributeLabel = '';
  labelInput.value = attribute.label;
  labelField.append(labelText, labelInput);

  const valueField = document.createElement('label');
  valueField.className = 'vente-attribute-field';
  const valueText = document.createElement('span');
  valueText.textContent = 'Valeur';
  const valueInput = document.createElement('input');
  valueInput.className = 'vl-input';
  valueInput.type = 'text';
  valueInput.maxLength = 500;
  valueInput.required = true;
  valueInput.autocomplete = 'off';
  valueInput.dataset.attributeValue = '';
  valueInput.value = attribute.value;
  valueField.append(valueText, valueInput);

  const removeButton = document.createElement('button');
  removeButton.className = 'vl-button vl-button-danger vente-attribute-remove';
  removeButton.type = 'button';
  removeButton.textContent = 'Retirer';
  removeButton.setAttribute('aria-label', 'Retirer cette caractéristique');
  removeButton.addEventListener('click', () => {
    row.remove();
    updateAttributeAddButton(container, button);
  });

  row.append(labelField, valueField, removeButton);
  container.append(row);
  updateAttributeAddButton(container, button);
}

function productFormValues(form, attributeContainer) {
  const values = new FormData(form);
  return {
    title: values.get('title'),
    description: values.get('description'),
    price: values.get('price'),
    discountPercent: Number(values.get('discountPercent') || 0),
    quantity: Number(values.get('quantity') || 0),
    attributes: collectProductAttributes(attributeContainer)
  };
}

async function uploadProductImage(productId, file) {
  const route = `/vital/api/panel/vente/products/${encodeURIComponent(productId)}` +
    `/images?name=${encodeURIComponent(file.name)}`;
  return panelAuth.request(route, {
    method: 'POST',
    headers: { 'Content-Type': file.type },
    body: file
  });
}

function updateEditForm(product) {
  editProductForm.elements.title.value = product.title;
  editProductForm.elements.description.value = product.description;
  editProductForm.elements.price.value = (product.priceCents / 100).toFixed(2);
  editProductForm.elements.discountPercent.value = String(product.discountPercent || 0);
  editProductForm.elements.quantity.value = String(product.quantity ?? 0);
  editProductForm.elements.images.value = '';
  editProductAttributes.replaceChildren();
  for (const attribute of product.attributes || []) {
    addProductAttribute(editProductAttributes, addEditAttributeButton, attribute);
  }
  updateAttributeAddButton(editProductAttributes, addEditAttributeButton);
  renderExistingImages(product);
}

function updateExistingImageControls() {
  for (const [index, item] of [...existingProductImages.children].entries()) {
    const moveUp = item.querySelector('[data-image-move="up"]');
    const moveDown = item.querySelector('[data-image-move="down"]');
    const remove = item.querySelector('.existing-image-remove');
    moveUp.disabled = index === 0;
    moveUp.setAttribute('aria-label', `Déplacer l’image ${index + 1} vers le haut`);
    moveDown.disabled = index === existingProductImages.children.length - 1;
    moveDown.setAttribute('aria-label', `Déplacer l’image ${index + 1} vers le bas`);
    remove.setAttribute('aria-label', `Supprimer l’image ${index + 1}`);
  }
}

function moveExistingImage(item, offset) {
  const items = [...existingProductImages.children];
  const index = items.indexOf(item);
  const target = items[index + offset];
  if (!target) return;

  if (offset < 0) existingProductImages.insertBefore(item, target);
  else existingProductImages.insertBefore(target, item);
  updateExistingImageControls();
}

function renderExistingImages(product) {
  const fragment = document.createDocumentFragment();
  for (const [index, imageData] of product.images.entries()) {
    const item = document.createElement('div');
    item.className = 'existing-image-item';
    item.dataset.imageId = imageData.id;
    const image = document.createElement('img');
    image.src = productImageUrl(product.id, imageData.id);
    image.alt = imageData.name;
    image.loading = 'lazy';
    const actions = document.createElement('div');
    actions.className = 'existing-image-actions';
    for (const [offset, direction, icon] of [
      [-1, 'up', '↑'],
      [1, 'down', '↓']
    ]) {
      const move = document.createElement('button');
      move.type = 'button';
      move.className = 'vl-button vl-button-secondary existing-image-move';
      move.dataset.imageMove = direction;
      move.textContent = icon;
      move.disabled = offset < 0 ? index === 0 : index === product.images.length - 1;
      move.setAttribute(
        'aria-label',
        `Déplacer l’image ${index + 1} vers le ${direction === 'up' ? 'haut' : 'bas'}`
      );
      move.addEventListener('click', () => moveExistingImage(item, offset));
      actions.append(move);
    }
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'vl-button vl-button-danger existing-image-remove';
    remove.textContent = 'Supprimer';
    remove.disabled = product.images.length === 1;
    remove.setAttribute('aria-label', `Supprimer l’image ${index + 1}`);
    remove.addEventListener('click', async () => {
      if (!currentProduct || currentProduct.images.length < 2) return;
      remove.disabled = true;
      try {
        await panelAuth.request(
          `/vital/api/panel/vente/products/${encodeURIComponent(product.id)}` +
            `/images/${encodeURIComponent(imageData.id)}`,
          { method: 'DELETE' }
        );
        await loadProducts();
        if (currentProduct) {
          updateEditForm(currentProduct);
        }
      } catch (error) {
        setMessage(editProductMessage, error.message || 'Impossible de supprimer cette image.', true);
        remove.disabled = false;
      }
    });
    item.append(image, actions, remove);
    fragment.append(item);
  }
  existingProductImages.replaceChildren(fragment);
  updateExistingImageControls();
}

createProductForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const submitButton = createProductForm.querySelector('button[type="submit"]');
  const files = [...createProductForm.elements.images.files];
  setMessage(createProductMessage, '');
  submitButton.disabled = true;
  let createdProductId = null;
  try {
    validateImageFiles(files);
    const response = await panelAuth.request('/vital/api/panel/vente/products', {
      method: 'POST',
      body: JSON.stringify(productFormValues(createProductForm, createProductAttributes))
    });
    createdProductId = response.product?.id;
    if (!createdProductId) throw new Error('Le serveur n’a pas confirmé la création du produit.');
    try {
      for (const file of files) await uploadProductImage(createdProductId, file);
    } catch (uploadError) {
      try {
        await panelAuth.request(
          `/vital/api/panel/vente/products/${encodeURIComponent(createdProductId)}`,
          { method: 'DELETE' }
        );
      } catch (rollbackError) {
        throw new Error(
          `Le produit a été créé, mais l’image n’a pas pu être ajoutée et le nettoyage a échoué : ${rollbackError.message}`
        );
      }
      throw uploadError;
    }
    createProductForm.reset();
    createProductAttributes.replaceChildren();
    updateAttributeAddButton(createProductAttributes, addCreateAttributeButton);
    createProductDialog.close();
    await loadProducts();
    history.pushState({}, '', buildProductUrl(createdProductId));
    renderRoute();
    window.scrollTo({ top: 0, behavior: 'instant' });
  } catch (error) {
    setMessage(createProductMessage, error.message || 'Impossible d’ajouter le produit.', true);
  } finally {
    submitButton.disabled = false;
  }
});

addCreateAttributeButton.addEventListener('click', () => {
  addProductAttribute(createProductAttributes, addCreateAttributeButton);
});

openCreateProductButton.addEventListener('click', () => {
  createProductForm.reset();
  createProductAttributes.replaceChildren();
  updateAttributeAddButton(createProductAttributes, addCreateAttributeButton);
  setMessage(createProductMessage, '');
  showProductDialog(createProductDialog);
});

document.getElementById('close-create-product').addEventListener('click', () => {
  createProductDialog.close();
});
document.getElementById('cancel-create-product').addEventListener('click', () => {
  createProductDialog.close();
});

addEditAttributeButton.addEventListener('click', () => {
  addProductAttribute(editProductAttributes, addEditAttributeButton);
});

editProductButton.addEventListener('click', () => {
  if (!currentProduct) return;
  updateEditForm(currentProduct);
  setMessage(editProductMessage, '');
  showProductDialog(editProductDialog);
});

document.getElementById('close-edit-product').addEventListener('click', () => {
  editProductDialog.close();
});

editProductForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!currentProduct) return;
  const product = currentProduct;
  const submitButton = editProductForm.querySelector('button[type="submit"]');
  const newImages = [...editProductForm.elements.images.files];
  submitButton.disabled = true;
  setMessage(editProductMessage, '');
  try {
    validateImageFiles(newImages, product.images.length, false);
    await panelAuth.request(
      `/vital/api/panel/vente/products/${encodeURIComponent(product.id)}`,
      {
        method: 'PUT',
        body: JSON.stringify({
          ...productFormValues(editProductForm, editProductAttributes),
          imageOrder: [...existingProductImages.children].map((item) => item.dataset.imageId)
        })
      }
    );
    for (const file of newImages) await uploadProductImage(product.id, file);
    await loadProducts();
    editProductDialog.close();
  } catch (error) {
    try {
      await loadProducts();
    } catch (loadError) {
      console.error('Impossible de recharger le catalogue après une erreur de modification :', loadError);
    }
    setMessage(editProductMessage, error.message || 'Impossible d’enregistrer le produit.', true);
  } finally {
    submitButton.disabled = false;
  }
});

deleteProductButton.addEventListener('click', async () => {
  if (!currentProduct) return;
  const confirmed = await showActionConfirmation({
    title: 'Supprimer ce produit ?',
    message: `Supprimer « ${currentProduct.title} » et toutes ses images ?`,
    confirmLabel: 'Supprimer'
  });
  if (!confirmed) return;
  deleteProductButton.disabled = true;
  try {
    await panelAuth.request(
      `/vital/api/panel/vente/products/${encodeURIComponent(currentProduct.id)}`,
      { method: 'DELETE' }
    );
    history.pushState({}, '', buildCatalogUrl());
    await loadProducts();
  } catch (error) {
    setMessage(productMessage, error.message || 'Impossible de supprimer le produit.', true);
  } finally {
    deleteProductButton.disabled = false;
  }
});

document.getElementById('copy-product-link').addEventListener('click', async () => {
  if (!currentProduct) return;
  try {
    await navigator.clipboard.writeText(window.location.href);
    setMessage(productMessage, 'Lien du produit copié.');
  } catch (error) {
    setMessage(productMessage, 'Impossible de copier le lien dans le presse-papiers.', true);
    console.error('Impossible de copier le lien du produit :', error);
  }
});

document.getElementById('back-to-catalog').addEventListener('click', (event) => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const scrollPosition = getCatalogScrollPosition();
  history.pushState(
    { ...getCurrentHistoryState(), catalogScrollY: scrollPosition },
    '',
    buildCatalogUrl()
  );
  renderRoute();
  window.scrollTo({ top: scrollPosition, behavior: 'instant' });
});

window.addEventListener('popstate', () => {
  renderRoute();
  const params = new URLSearchParams(window.location.search);
  const scrollPosition = params.has('product') ||
    params.get('cart') === '1' ||
    params.has('order') ||
    params.get('orders') === '1'
    ? 0
    : getCatalogScrollPosition();
  requestAnimationFrame(() => window.scrollTo({ top: scrollPosition, behavior: 'instant' }));
});
window.addEventListener('scroll', updateCatalogControlsStickyState, { passive: true });
window.addEventListener('resize', refreshCatalogControlsStickyState);
updateCatalogControlsStickyState();
openCatalogFiltersButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
openCartButton.addEventListener('click', () => {
  const currentParams = new URLSearchParams(window.location.search);
  if (
    !currentParams.has('product') &&
    currentParams.get('cart') !== '1' &&
    !currentParams.has('order') &&
    currentParams.get('orders') !== '1'
  ) {
    saveCatalogScrollPosition();
  }
  setMessage(cartMessage, '');
  renderShoppingCart();
  history.pushState(
    { ...getCurrentHistoryState(), cartReturnUrl: `${window.location.pathname}${window.location.search}${window.location.hash}` },
    '',
    buildCartUrl()
  );
  renderRoute();
  window.scrollTo({ top: 0, behavior: 'instant' });
});
continueShoppingButton.addEventListener('click', (event) => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const returnUrl = getCurrentHistoryState().cartReturnUrl || buildCatalogUrl();
  history.pushState({}, '', returnUrl);
  renderRoute();
  const scrollPosition = new URLSearchParams(returnUrl.split('?')[1] || '').has('product')
    ? 0
    : getCatalogScrollPosition();
  window.scrollTo({ top: scrollPosition, behavior: 'instant' });
});
openCheckoutButton.addEventListener('click', () => {
  if (!shoppingCartItems.length) return;
  checkoutForm.reset();
  setMessage(checkoutMessage, '');
  currentCheckoutRequestId ??= window.crypto.randomUUID();
  updateCheckoutTotals();
  checkoutDialog.showModal();
});
document.getElementById('close-checkout').addEventListener('click', () => checkoutDialog.close());
document.getElementById('close-order-success').addEventListener('click', () => orderSuccessDialog.close());
document.getElementById('dismiss-order-success').addEventListener('click', () => orderSuccessDialog.close());
shareOrderSuccessCodeButton.addEventListener('click', async () => {
  const code = normalizeOrderCode(orderSuccessCode.textContent);
  if (!code) return;
  try {
    const result = await shareOrderCode(code);
    setMessage(
      document.getElementById('order-success-share-message'),
      result === 'copied'
        ? 'Code copié. Colle-le dans Snapchat pour me l’envoyer.'
        : 'Code partagé. Envoie-le-moi sur Snapchat pour confirmer ta commande.'
    );
  } catch (error) {
    if (error.name === 'AbortError') return;
    console.error('Impossible de partager le code de commande :', error);
    setMessage(
      document.getElementById('order-success-share-message'),
      'Le partage a échoué. Réessaie ou copie le code affiché.',
      true
    );
  }
});
checkoutForm.addEventListener('change', updateCheckoutTotals);
checkoutForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!shoppingCartItems.length || !checkoutForm.reportValidity()) return;
  checkoutSubmitButton.disabled = true;
  setMessage(checkoutMessage, '');
  const fulfillment = checkoutForm.querySelector('input[name="fulfillment"]:checked')?.value;
  const requestId = currentCheckoutRequestId ??= window.crypto.randomUUID();
  const payload = {
    requestId,
    fulfillment,
    deliveryAddress: fulfillment === 'delivery'
      ? `${checkoutStreetInput.value.trim()}, ${checkoutCityInput.value.trim()}`
      : '',
    items: shoppingCartItems.map(({ productId, quantity }) => ({ productId, quantity }))
  };
  try {
    const response = await fetch(window.config.getApiUrl('/vital/api/vente/orders'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    let data;
    try {
      data = await response.json();
    } catch (error) {
      throw new Error('Le serveur a renvoyé une réponse de commande invalide.', { cause: error });
    }
    if (!response.ok) {
      if (response.status < 500) currentCheckoutRequestId = null;
      throw new Error(data.error || 'Impossible d’enregistrer la commande.');
    }
    const orderCode = normalizeOrderCode(data.order?.code);
    if (!orderCode) {
      throw new Error('Le serveur n’a pas confirmé le code de commande.');
    }

    currentCheckoutRequestId = null;
    if (!accountCommercePreferences) {
      throw new Error('Impossible d’enregistrer la dernière commande dans ce panier.');
    }
    accountCommercePreferences.lastOrderCode = orderCode;
    accountCommercePreferences.orderCodes = normalizeOrderCodes(
      accountCommercePreferences.orderCodes,
      orderCode
    );
    const cartCleared = await saveShoppingCart([]);
    let orderMessage = cartCleared
      ? ''
      : 'Commande enregistrée, mais le panier n’a pas pu être effacé de ce compte ou de cet appareil.';
    try {
      await loadProducts();
    } catch (error) {
      console.error('Impossible de rafraîchir le stock après la commande :', error);
      orderMessage = [
        orderMessage,
        'Le stock affiché n’a pas pu être actualisé. Recharge la page.'
      ].filter(Boolean).join(' ');
    }
    checkoutDialog.close();
    await loadCustomerOrderHistory();
    orderSuccessCode.textContent = orderCode;
    orderSuccessMessage.textContent = fulfillment === 'delivery'
      ? 'Ta commande est enregistrée. Partage ce code avec moi sur Snapchat pour que nous puissions organiser la livraison.'
      : 'Ta commande est enregistrée. Partage ce code avec moi sur Snapchat pour que nous puissions organiser le retrait à Boudry.';
    setMessage(document.getElementById('order-success-share-message'), '');
    orderSuccessDialog.showModal();
    if (orderMessage) setMessage(cartMessage, orderMessage, true);
  } catch (error) {
    console.error('Impossible de passer la commande :', error);
    setMessage(checkoutMessage, error.message || 'Impossible de passer la commande.', true);
  } finally {
    checkoutSubmitButton.disabled = false;
  }
});
cartOrderHistoryList.addEventListener('click', async (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const button = target.closest('button[data-order-action][data-order-code]');
  if (!(button instanceof HTMLButtonElement)) return;
  const code = normalizeOrderCode(button.dataset.orderCode);
  const order = customerOrderHistory.find((entry) => entry.code === code);
  if (!code || !order) return;

  if (button.dataset.orderAction === 'share') {
    try {
      const result = await shareOrderCode(code);
      setMessage(cartOrderHistoryMessage, result === 'copied'
        ? 'Code copié. Colle-le dans Snapchat pour me l’envoyer.'
        :         'Code partagé. Envoie-le-moi sur Snapchat pour confirmer ta commande.');
    } catch (error) {
      if (error.name === 'AbortError') return;
      console.error('Impossible de partager le code de commande :', error);
      setMessage(cartOrderHistoryMessage, 'Le partage a échoué. Réessaie ou copie le code affiché.', true);
    }
    return;
  }

  if (button.dataset.orderAction !== 'cancel' || order.status !== 'pending') return;
  const confirmed = await showActionConfirmation({
    title: 'Annuler cette commande ?',
    message: `Annuler la commande ${code} ? Les quantités seront remises en stock.`,
    confirmLabel: 'Annuler la commande'
  });
  if (!confirmed) return;
  button.disabled = true;
  try {
    const response = await fetch(window.config.getApiUrl(
      `/vital/api/vente/orders/${encodeURIComponent(code)}/cancel`
    ), { method: 'POST' });
    let data;
    try {
      data = await response.json();
    } catch (error) {
      throw new Error('Le serveur a renvoyé une réponse d’annulation invalide.', { cause: error });
    }
    if (!response.ok) throw new Error(data.error || 'Impossible d’annuler cette commande.');
    if (!data.order || data.order.code !== code || data.order.status !== 'cancelled') {
      throw new Error('Le serveur n’a pas confirmé l’annulation de la commande.');
    }

    customerOrderHistory = customerOrderHistory.filter((entry) => entry.code !== code);
    renderCustomerOrderHistory();
    let cancellationMessage = 'Commande annulée et retirée de ton historique.';
    let refreshFailed = false;
    if (!await forgetCustomerOrderCode(code)) {
      cancellationMessage += ' Le retrait n’a pas pu être sauvegardé correctement.';
      refreshFailed = true;
    }
    try {
      await loadProducts();
    } catch (error) {
      console.error('Impossible de rafraîchir le stock après annulation :', error);
      cancellationMessage += ' Le stock affiché n’a pas pu être actualisé. Recharge la page.';
      refreshFailed = true;
    }
    orderHistoryRequestNumber += 1;
    renderCustomerOrderHistory();
    setMessage(cartOrderHistoryMessage, cancellationMessage, refreshFailed);
  } catch (error) {
    console.error('Impossible d’annuler la commande :', error);
    setMessage(cartOrderHistoryMessage, error.message || 'Impossible d’annuler la commande.', true);
    button.disabled = false;
  }
});
ordersView.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const button = target.closest('button[data-complete-order]');
  if (!(button instanceof HTMLButtonElement) || !button.dataset.completeOrder) return;
  markOrderComplete(button.dataset.completeOrder, button);
});
ordersSearchInput.addEventListener('input', () => renderOrderList(adminOrders));
addProductToCartButton.addEventListener('click', addCurrentProductToCart);
productCartQuantity.addEventListener('input', updateAddToCartButton);
cartItemsList.addEventListener('click', handleShoppingCartAction);
catalogSearchControl.addEventListener('submit', (event) => {
  event.preventDefault();
  submitProductSearch();
});
productSearch.addEventListener('input', () => {
  updateSearchClearButton();
  persistSearchDraft(productSearch.value, productSearch.value.trim() !== appliedSearchTerm);
  renderSearchSuggestions();
});
productSearch.addEventListener('focus', () => renderSearchSuggestions());
productSearch.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    hideSearchSuggestions();
  }
});
clearProductSearch.addEventListener('click', () => {
  productSearch.value = '';
  updateSearchClearButton();
  submitProductSearch();
  productSearch.focus();
  renderSearchSuggestions();
});
document.addEventListener('pointerdown', (event) => {
  if (!catalogSearchControl.contains(event.target)) hideSearchSuggestions();
});
for (const button of productSortButtons) {
  button.addEventListener('click', () => {
    setActiveSortMode(button.dataset.sortMode);
    updateCatalogUrl(true);
    renderCatalog();
  });
}
discountFilterButton.addEventListener('click', () => {
  discountFilterButton.setAttribute(
    'aria-pressed',
    String(!isDiscountFilterActive())
  );
  updateCatalogUrl(true);
  renderCatalog();
});
loadMoreProductsButton.addEventListener('click', () => {
  visibleProductCount += catalogPageSize;
  renderCatalog();
});
for (const thumb of [minPriceThumb, maxPriceThumb]) {
  thumb.addEventListener('keydown', (event) => handlePriceThumbKeydown(event, thumb));
}
minPriceInput.addEventListener('change', () => commitPriceRangeInput(minPriceInput, minPriceThumb));
maxPriceInput.addEventListener('change', () => commitPriceRangeInput(maxPriceInput, maxPriceThumb));
priceRangeSlider.addEventListener('pointerdown', (event) => {
  activePriceThumb = event.target.closest('.price-range-thumb');
  if (!activePriceThumb) {
    const bounds = priceRangeSlider.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    const value = lowestProductPriceCents +
      ratio * (highestProductPriceCents - lowestProductPriceCents);
    const minDistance = Math.abs(value - selectedMinPriceCents);
    const maxDistance = Math.abs(value - selectedMaxPriceCents);
    activePriceThumb = minDistance < maxDistance ? minPriceThumb : maxPriceThumb;
  }
  activePricePointerId = event.pointerId;
  event.preventDefault();
  activePriceThumb.focus({ preventScroll: true });
  priceRangeSlider.setPointerCapture(event.pointerId);
  updatePriceRangeFromPointer(event.clientX);
});
priceRangeSlider.addEventListener('pointermove', (event) => {
  if (activePricePointerId === event.pointerId) updatePriceRangeFromPointer(event.clientX);
});
function finishPriceRangeDrag(event) {
  if (activePricePointerId !== event.pointerId) return;
  if (priceRangeSlider.hasPointerCapture(event.pointerId)) {
    priceRangeSlider.releasePointerCapture(event.pointerId);
  }
  activePriceThumb = null;
  activePricePointerId = null;
}
priceRangeSlider.addEventListener('pointerup', finishPriceRangeDrag);
priceRangeSlider.addEventListener('pointercancel', finishPriceRangeDrag);
for (const rail of recentlyViewedRails) {
  rail.previousButton.addEventListener('click', () => {
    rail.grid.scrollBy({ left: -getRecentlyViewedScrollStep(rail), behavior: 'smooth' });
  });
  rail.nextButton.addEventListener('click', () => {
    rail.grid.scrollBy({ left: getRecentlyViewedScrollStep(rail), behavior: 'smooth' });
  });
  rail.grid.addEventListener('scroll', () => updateRecentlyViewedRailControls(rail), { passive: true });
}
window.addEventListener('resize', () => {
  for (const rail of recentlyViewedRails) updateRecentlyViewedRailControls(rail);
});

mainImageFrame.addEventListener('click', () => openImageViewer());
document.getElementById('close-image-viewer').addEventListener('click', () => imageViewer.close());
previousProductImage.addEventListener('click', () => {
  if (currentProduct) selectGalleryImage(currentProduct, currentGalleryIndex - 1);
});
nextProductImage.addEventListener('click', () => {
  if (currentProduct) selectGalleryImage(currentProduct, currentGalleryIndex + 1);
});
imageViewerPhoto.addEventListener('wheel', (event) => {
  event.preventDefault();
  const scaleFactor = event.deltaY < 0 ? 1.2 : 1 / 1.2;
  setImageZoom(imageZoom * scaleFactor, event.clientX, event.clientY);
}, { passive: false });
imageViewerPhoto.addEventListener('dblclick', (event) => {
  event.preventDefault();
  setImageZoom(imageZoom === 1 ? 2 : 1, event.clientX, event.clientY);
});
imageViewerPhoto.addEventListener('pointerdown', (event) => {
  if (event.pointerType === 'mouse' && imageZoom <= 1) return;
  event.preventDefault();
  activeImagePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  imageViewerPhoto.setPointerCapture(event.pointerId);
  if (activeImagePointers.size === 1 && imageZoom > 1) startImagePan(event.pointerId, event.clientX, event.clientY);
  if (activeImagePointers.size === 2) {
    activeImagePointer = null;
    imageViewerPhoto.classList.remove('is-dragging');
    const [first, second] = activeImagePointers.values();
    pinchStartDistance = Math.hypot(first.x - second.x, first.y - second.y);
    pinchStartZoom = imageZoom;
  }
});
imageViewerPhoto.addEventListener('pointermove', (event) => {
  if (!activeImagePointers.has(event.pointerId)) return;
  activeImagePointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  if (activeImagePointers.size === 2 && pinchStartDistance > 0) {
    const [first, second] = activeImagePointers.values();
    const pinchDistance = Math.hypot(first.x - second.x, first.y - second.y);
    setImageZoom(
      pinchStartZoom * pinchDistance / pinchStartDistance,
      (first.x + second.x) / 2,
      (first.y + second.y) / 2
    );
    return;
  }
  if (event.pointerId !== activeImagePointer) return;
  imagePanX = imageDragOriginX + event.clientX - imageDragStartX;
  imagePanY = imageDragOriginY + event.clientY - imageDragStartY;
  clampImagePan();
  applyImageZoom();
});
function startImagePan(pointerId, clientX, clientY) {
  activeImagePointer = pointerId;
  imageDragStartX = clientX;
  imageDragStartY = clientY;
  imageDragOriginX = imagePanX;
  imageDragOriginY = imagePanY;
  imageViewerPhoto.classList.add('is-dragging');
}
function finishImagePan(event) {
  if (!activeImagePointers.has(event.pointerId)) return;
  activeImagePointers.delete(event.pointerId);
  pinchStartDistance = 0;
  if (activeImagePointers.size === 1 && imageZoom > 1) {
    const [pointerId, point] = activeImagePointers.entries().next().value;
    startImagePan(pointerId, point.x, point.y);
  } else {
    activeImagePointer = null;
    imageViewerPhoto.classList.remove('is-dragging');
  }
}
imageViewerPhoto.addEventListener('pointerup', finishImagePan);
imageViewerPhoto.addEventListener('pointercancel', finishImagePan);
imageViewer.addEventListener('keydown', (event) => {
  if (!imageViewer.open || !currentProduct) return;
  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    selectGalleryImage(currentProduct, currentGalleryIndex - 1);
  } else if (event.key === 'ArrowRight') {
    event.preventDefault();
    selectGalleryImage(currentProduct, currentGalleryIndex + 1);
  }
});
for (const dialog of [createProductDialog, editProductDialog, imageViewer]) {
  dialog.addEventListener('close', handleProductDialogClose);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}
imageViewer.addEventListener('click', (event) => {
  if (event.target instanceof Element && event.target.closest('img, button')) return;
  imageViewer.close();
});

async function initialize() {
  openOrdersButton.href = buildOrdersUrl();
  await loadAccountCommercePreferences();
  const accessCheck = checkProductAccess();
  try {
    await loadProducts();
  } catch (error) {
    setMessage(catalogMessage, error.message || 'Impossible de charger le catalogue.', true);
    catalogEmpty.hidden = true;
  }
  canManageProducts = await accessCheck;
  openOrdersButton.hidden = !canManageProducts;
  openCreateProductButton.hidden = !canManageProducts;
  renderRoute();
}

initialize();
