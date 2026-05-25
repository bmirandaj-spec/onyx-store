import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaShoppingCart,
  FaBars,
  FaTimes,
  FaWhatsapp,
  FaSearch,
} from 'react-icons/fa';

export default function App() {
  const whatsappNumber = '51966313047';

  const isMobile = window.innerWidth < 768;

  const [cart, setCart] = useState<
    { name: string; price: number; image: string }[]
  >([]);

  const [cartOpen, setCartOpen] = useState(false);

  const [menuOpen, setMenuOpen] = useState(false);

  const [paymentOpen, setPaymentOpen] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const [selectedSize, setSelectedSize] = useState('M');

  const [search, setSearch] = useState('');

  const [selectedColor, setSelectedColor] = useState('Todos');

  const navStyle = {
    color: '#fff',
    textDecoration: 'none',
    fontSize: '15px',
    fontWeight: 'bold' as const,
  };

  const products = [
    {
      name: 'Oversize Black Essential',
      color: 'Negro',
      price: 59.9,
      image:
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop',
    },

    {
      name: 'Oversize White Street',
      color: 'Blanco',
      price: 59.9,
      image:
        'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1200&auto=format&fit=crop',
    },

    {
      name: 'Urban Beige Oversize',
      color: 'Beige',
      price: 64.9,
      image:
        'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop',
    },

    {
      name: 'Grey Minimal Tee',
      color: 'Gris',
      price: 59.9,
      image:
        'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1200&auto=format&fit=crop',
    },
  ];

  const filteredProducts = products.filter((product) => {
    const matchSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchColor =
      selectedColor === 'Todos' ||
      product.color === selectedColor;

    return matchSearch && matchColor;
  });

  const addToCart = (product: any) => {
    setCart([...cart, product]);
  };

  const openWhatsApp = (product: string) => {
    const message = `Hola ONYX, quiero comprar: ${product} - Talla ${selectedSize}`;

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      '_blank'
    );
  };

  return (
    <div
      style={{
        background: '#0f0f0f',
        color: '#fff',
        minHeight: '100vh',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      {/* HEADER */}
      <header
        style={{
          background: 'rgba(0,0,0,0.9)',
          backdropFilter: 'blur(10px)',
          color: '#fff',
          padding: isMobile ? '15px' : '20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          borderBottom: '1px solid #222',
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: isMobile ? '22px' : '28px',
            letterSpacing: '4px',
          }}
        >
          ONYX
        </h1>

        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: isMobile ? '12px' : '20px',
          }}
        >
          {!isMobile && (
            <>
              <a href="#" style={navStyle}>
                Inicio
              </a>

              <a href="#productos" style={navStyle}>
                Productos
              </a>

              <a href="#" style={navStyle}>
                Ofertas
              </a>

              <a href="#" style={navStyle}>
                Contacto
              </a>
            </>
          )}

          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            style={{
              color: '#25D366',
              fontSize: '22px',
            }}
          >
            <FaWhatsapp />
          </a>

          {/* CARRITO */}
          <div
            onClick={() => setCartOpen(!cartOpen)}
            style={{
              position: 'relative',
              cursor: 'pointer',
            }}
          >
            <FaShoppingCart size={22} />

            <span
              style={{
                position: 'absolute',
                top: '-10px',
                right: '-10px',
                background: '#fff',
                color: '#000',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                fontWeight: 'bold',
              }}
            >
              {cart.length}
            </span>
          </div>

          {/* MENU */}
          <div
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              cursor: 'pointer',
            }}
          >
            {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </div>
        </nav>
      </header>

      {/* MENU MOBILE */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: '#111',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            borderBottom: '1px solid #222',
          }}
        >
          <a href="#" style={navStyle}>
            Inicio
          </a>

          <a href="#productos" style={navStyle}>
            Productos
          </a>

          <a href="#" style={navStyle}>
            Ofertas
          </a>

          <a href="#" style={navStyle}>
            Contacto
          </a>
        </motion.div>
      )}

      {/* HERO */}
      <section
        style={{
          position: 'relative',
          height: isMobile ? '70vh' : '90vh',
          overflow: 'hidden',
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1600&auto=format&fit=crop"
          alt="Fashion"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(40%)',
          }}
        />

        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
            width: '90%',
          }}
        >
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            style={{
              fontSize: isMobile ? '48px' : '90px',
              marginBottom: '20px',
              letterSpacing: '4px',
            }}
          >
            ONYX
          </motion.h2>

          <p
            style={{
              fontSize: isMobile ? '16px' : '24px',
              color: '#ddd',
            }}
          >
            Urban Elegance • Oversize Fashion
          </p>
        </div>
      </section>

      {/* FILTROS */}
      <section
        style={{
          padding: isMobile ? '20px' : '40px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '20px',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            background: '#1a1a1a',
            padding: '12px 18px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            width: isMobile ? '100%' : 'auto',
          }}
        >
          <FaSearch />

          <input
            type="text"
            placeholder="Buscar producto..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#fff',
              outline: 'none',
              width: '100%',
            }}
          />
        </div>

        <select
          value={selectedColor}
          onChange={(e) => setSelectedColor(e.target.value)}
          style={{
            background: '#1a1a1a',
            color: '#fff',
            border: 'none',
            padding: '12px 18px',
            borderRadius: '12px',
            width: isMobile ? '100%' : 'auto',
          }}
        >
          <option>Todos</option>
          <option>Negro</option>
          <option>Blanco</option>
          <option>Beige</option>
          <option>Gris</option>
        </select>
      </section>

      {/* PRODUCTOS */}
      <section
        id="productos"
        style={{
          padding: isMobile ? '20px' : '40px',
        }}
      >
        <h2
          style={{
            textAlign: 'center',
            marginBottom: '50px',
            fontSize: isMobile ? '30px' : '42px',
            letterSpacing: '3px',
          }}
        >
          NUEVA COLECCIÓN
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile
              ? '1fr'
              : 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '30px',
          }}
        >
          {filteredProducts.map((product) => (
            <motion.div
              whileHover={{ scale: 1.03 }}
              key={product.name}
              onClick={() => setSelectedProduct(product)}
              style={{
                background: '#181818',
                borderRadius: '24px',
                overflow: 'hidden',
                cursor: 'pointer',
              }}
            >
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: '100%',
                  height: '350px',
                  objectFit: 'cover',
                }}
              />

              <div style={{ padding: '24px' }}>
                <h3>{product.name}</h3>

                <p style={{ color: '#aaa' }}>
                  Color: {product.color}
                </p>

                <p
                  style={{
                    fontSize: '24px',
                    fontWeight: 'bold',
                  }}
                >
                  S/ {product.price}
                </p>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(product);
                  }}
                  style={{
                    width: '100%',
                    background: '#fff',
                    color: '#000',
                    border: 'none',
                    padding: '14px',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    marginTop: '15px',
                  }}
                >
                  Agregar al carrito
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* MODAL PRODUCTO */}
      {selectedProduct && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.9)',
            zIndex: 2000,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '20px',
            overflowY: 'auto',
          }}
        >
          <div
            style={{
              background: '#111',
              borderRadius: '24px',
              maxWidth: '1100px',
              width: '100%',
              display: 'grid',
              gridTemplateColumns: isMobile
                ? '1fr'
                : '1fr 1fr',
              overflow: 'hidden',
            }}
          >
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              style={{
                width: '100%',
                height: isMobile ? '350px' : '100%',
                objectFit: 'cover',
              }}
            />

            <div
              style={{
                padding: isMobile ? '25px' : '40px',
              }}
            >
              <button
                onClick={() => setSelectedProduct(null)}
                style={{
                  background: 'transparent',
                  color: '#fff',
                  border: 'none',
                  fontSize: '24px',
                  cursor: 'pointer',
                  float: 'right',
                }}
              >
                ✕
              </button>

              <h2
                style={{
                  fontSize: isMobile ? '30px' : '42px',
                }}
              >
                {selectedProduct.name}
              </h2>

              <h3
                style={{
                  color: '#25D366',
                  fontSize: isMobile ? '26px' : '32px',
                }}
              >
                S/ {selectedProduct.price}
              </h3>

              <p
                style={{
                  color: '#aaa',
                  lineHeight: 1.8,
                  marginTop: '20px',
                }}
              >
                Polo premium oversize ONYX inspirado en moda urbana moderna.
              </p>

              <div
                style={{
                  marginTop: '30px',
                }}
              >
                <h4>Tallas</h4>

                <div
                  style={{
                    display: 'flex',
                    gap: '10px',
                    marginTop: '10px',
                    flexWrap: 'wrap',
                  }}
                >
                  {['S', 'M', 'L', 'XL'].map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      style={{
                        background:
                          selectedSize === size
                            ? '#fff'
                            : '#222',

                        color:
                          selectedSize === size
                            ? '#000'
                            : '#fff',

                        border: 'none',
                        padding: '12px 18px',
                        borderRadius: '10px',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: isMobile
                    ? 'column'
                    : 'row',
                  gap: '15px',
                  marginTop: '40px',
                }}
              >
                <button
                  onClick={() => addToCart(selectedProduct)}
                  style={{
                    flex: 1,
                    background: '#fff',
                    color: '#000',
                    border: 'none',
                    padding: '16px',
                    borderRadius: '14px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                  }}
                >
                  Agregar
                </button>

                <button
                  onClick={() =>
                    openWhatsApp(selectedProduct.name)
                  }
                  style={{
                    flex: 1,
                    background: '#25D366',
                    color: '#fff',
                    border: 'none',
                    padding: '16px',
                    borderRadius: '14px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                  }}
                >
                  Comprar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CARRITO */}
      {cartOpen && (
        <div
          style={{
            position: 'fixed',
            right: isMobile ? '5%' : '20px',
            top: isMobile ? '90px' : '100px',
            width: isMobile ? '90%' : '340px',
            maxHeight: '80vh',
            overflowY: 'auto',
            background: '#111',
            borderRadius: '20px',
            padding: '20px',
            zIndex: 999,
            boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
            border: '1px solid #222',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px',
            }}
          >
            <h3 style={{ margin: 0 }}>Carrito</h3>

            <button
              onClick={() => setCartOpen(false)}
              style={{
                background: 'transparent',
                color: '#fff',
                border: 'none',
                fontSize: '20px',
                cursor: 'pointer',
              }}
            >
              ✕
            </button>
          </div>

          {cart.length === 0 ? (
            <p style={{ color: '#888' }}>
              Tu carrito está vacío
            </p>
          ) : (
            <>
              {cart.map((item, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    gap: '12px',
                    marginBottom: '15px',
                    alignItems: 'center',
                    background: '#1b1b1b',
                    padding: '12px',
                    borderRadius: '14px',
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: '65px',
                      height: '65px',
                      objectFit: 'cover',
                      borderRadius: '12px',
                    }}
                  />

                  <div style={{ flex: 1 }}>
                    <p
                      style={{
                        margin: 0,
                        fontSize: '14px',
                        marginBottom: '6px',
                      }}
                    >
                      {item.name}
                    </p>

                    <strong
                      style={{
                        color: '#25D366',
                      }}
                    >
                      S/ {item.price}
                    </strong>
                  </div>

                  <button
                    onClick={() => {
                      const updatedCart = [...cart];
                      updatedCart.splice(index, 1);
                      setCart(updatedCart);
                    }}
                    style={{
                      background: '#ff3b30',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '8px 10px',
                      cursor: 'pointer',
                    }}
                  >
                    ✕
                  </button>
                </div>
              ))}

              <h3
                style={{
                  marginTop: '20px',
                }}
              >
                Total: S/{' '}
                {cart
                  .reduce((acc, item) => acc + item.price, 0)
                  .toFixed(2)}
              </h3>

              <button
                onClick={() => setPaymentOpen(true)}
                style={{
                  width: '100%',
                  background: '#25D366',
                  color: '#fff',
                  border: 'none',
                  padding: '16px',
                  borderRadius: '14px',
                  marginTop: '15px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                }}
              >
                Ir a pagar
              </button>
            </>
          )}
        </div>
      )}

      {/* CHECKOUT */}
      {paymentOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.9)',
            zIndex: 3000,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '20px',
            overflowY: 'auto',
          }}
        >
          <div
            style={{
              background: '#111',
              borderRadius: '24px',
              padding: isMobile ? '20px' : '30px',
              maxWidth: '500px',
              width: '100%',
              color: '#fff',
              position: 'relative',
              textAlign: 'center',
            }}
          >
            <button
              onClick={() => setPaymentOpen(false)}
              style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                background: 'transparent',
                border: 'none',
                color: '#fff',
                fontSize: '22px',
                cursor: 'pointer',
              }}
            >
              ✕
            </button>

            <h2
              style={{
                marginBottom: '10px',
                fontSize: isMobile ? '28px' : '34px',
                letterSpacing: '2px',
              }}
            >
              CHECKOUT ONYX
            </h2>

            <p
              style={{
                color: '#aaa',
                marginBottom: '25px',
              }}
            >
              Escanea el QR y realiza tu pago
            </p>

            <div
              style={{
                background: '#1b1b1b',
                padding: '20px',
                borderRadius: '20px',
              }}
            >
              <h3
                style={{
                  color: '#9C27B0',
                  marginBottom: '15px',
                  fontSize: '28px',
                }}
              >
                Yape
              </h3>

              <img
                src="/yape.png"
                alt="Yape"
                style={{
                  width: '100%',
                  maxWidth: '320px',
                  borderRadius: '16px',
                }}
              />

              <p
                style={{
                  marginTop: '15px',
                  color: '#aaa',
                  fontSize: '14px',
                }}
              >
                Escanea el QR y envía el comprobante.
              </p>
            </div>

            <h2
              style={{
                marginTop: '30px',
                fontSize: isMobile ? '26px' : '32px',
              }}
            >
              Total: S/{' '}
              {cart
                .reduce((acc, item) => acc + item.price, 0)
                .toFixed(2)}
            </h2>

            <button
              onClick={() =>
                window.open(
                  `https://wa.me/${whatsappNumber}`,
                  '_blank'
                )
              }
              style={{
                background: '#25D366',
                color: '#fff',
                border: 'none',
                padding: '16px',
                borderRadius: '14px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                marginTop: '20px',
                width: '100%',
              }}
            >
              Enviar comprobante
            </button>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer
        style={{
          background: '#000',
          padding: '40px',
          textAlign: 'center',
          color: '#999',
          marginTop: '80px',
        }}
      >
        <h3
          style={{
            color: '#fff',
            letterSpacing: '4px',
          }}
        >
          ONYX
        </h3>

        <p>Urban Elegance & Streetwear Premium</p>

        <p>© 2026 ONYX</p>
      </footer>
    </div>
  );
}