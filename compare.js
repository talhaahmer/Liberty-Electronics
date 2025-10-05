    // JavaScript for displaying product information on selection
    const productASelect = document.getElementById('productASelect');
    const productBSelect = document.getElementById('productBSelect');
    const productAInfo = document.getElementById('productAInfo');
    const productBInfo = document.getElementById('productBInfo');

    
    
    // Dummy product data
    const productData = {
      product1: {
        image: 'img/9173 WB.jpg',
        features: {
          Price: '97,700',
          Capacity: '6-7 Family Members',
          Door: 'Metal'
          // Add more features as needed
        }
      },
      product2: {
        image: 'img/9191-GD.jpg',
        features: {
          Price: '101,500',
          Capacity: '5-6 Family Members',
          Door: 'Metal'
          // Add more features as needed
        }
      },
      product3: {
        image: 'img/9188LVS.jpg',
        features: {
          Price: '49,500',
          Capacitys: '4-5 Family Memberss',
          Door: 'Metal'
          // Add more features as needed
        }
      },
      product4: {
        image: 'img/DFD-900.jpg',
        features: {
          Price: '265,850',
          Capacity: '12-14 Family Members',
          Door: 'Metal'
          // Add more features as needed
        }
      },
      product5: {
        image: 'img/DW10500 C.png',
        features: {
          Price: '45,300',
          Automatic: 'Yes',
          Color: 'White'
          // Add more features as needed
        }
      },
      product6: {
        image: 'img/DWT-255-C.png',
        features: {
          Price: 'PKR: 76,300',
          Motor: 'Induction',
          Color: 'White'
          // Add more features as needed
        }
      },
      product7: {
        image: 'img/DWT270.jpg',
        features: {
          Price: '105,900',
          Body: 'Plastic',
          Buzzer: 'Yes'
          // Add more features as needed
        }
      },
      product8: {
        image: 'img/6100 W-HAQ.png',
        features: {
          Price: '28,600',
          Body: 'Plastic',
          Color: 'White'
          // Add more features as needed
        }
      },
      product9: {
        image: 'img/dishwasher1.jpg',
        features: {
          Price: '200,000',
          Motor: '(BLDC)',
          Rating: 'A++'
          // Add more features as needed
        }
      },
      product10: {
        image: 'img/dishwasher2.jpg',
        features: {
          Price: '180,000',
          Motor: '(BLDC)',
          Color: 'Black'
          // Add more features as needed
        }
      },
      product11: {
        image: 'img/electric kettle.png',
        features: {
          Price: '8,400',
          Capacity: '1 L',
          Power: '1200 W'
          // Add more features as needed
        }
      },
      product12: {
        image: 'img/straightner.jpg',
        features: {
          Price: '10,900',
          Temperature: '220 °C',
          LCD: 'Yes'
          // Add more features as needed
        }
      },
      product13: {
    image: 'img/DELL-LED-SE2222H-Price-in-pakisitan-galaxy.pk_-600x600.jpg',
    features: {
      Price: '34,500',
      Resolution: 'FHD (1920 x 1080)',
      Display: 'A++'
      // Add more features as needed
    }
  },
      product14: {
        image: 'img/dell-latitude-3189-1-600x600.jpg',
        features: {
          Price: '21,999',
          Storage : '128GB',
          RAM : '4GB'
          // Add more features as needed
        }
      },
      product15: {
        image: 'img/dell-xps-13-1165-g7-13-3-11-gen-core-i7-9305-8gb-512gb-pakistan-priceoye-di8nz-500x500.webp',
        features: {
          
          Price: '350,000',
          Storage : '512GB',
          RAM: '8 GB'
          // Add more features as needed
        }
      },
      product16: {
        image: 'img/images (1).jpg',
        features: {
          Price: '399,999',
          Processor : '13th Gen Intel® Core™ i5-13500',
          RAM : '16gb'
          // Add more features as needed
        }
      },
      product17: {
        image: 'img/dell-kb216-myshop-pk-3.jpg',
        features: {
          Price : '3,000',
          Type : 'Manual',
          Color : 'Black'
          // Add more features as needed
        }
      },
      product18: {
        image: 'img/714DLyidIBL._SY679_.jpg',
        features: {
          Price: '800',
          Wireless: 'yes',
          Connectivity : '2.4GHz'
          // Add more features as needed
        }
      },
      product19: {
        image: 'img/download (3).jpg',
        features: {
          Price: '3,999',
          Frequency : '80 Hz',
          Color : 'Black'
          // Add more features as needed
        }
      },
      product20: {
        image: 'img/7cb3ac4e09210d6726af3da5ba7ea723.webp',
        features: {
          Price : '40,000',
          Processor : 'Core i5 4th Generation',
          Color: 'White'
          // Add more features as needed
        }
      },
      product21: {
        image: 'img/dell-power-companion-pw7015l-hero-504x350.avif',
        features: {
          Price: '8,000',
          Battery : '1000 mah',
          Type : 'Fast Charging'
          // Add more features as needed
        }
      },
      product22: {
        image: 'img/notebook-latitude-15-3540-gray-gallery-2.avif',
        features: {
          Price : '180,000',
          Processor : '13th Gen Intel® Core™ i3-1315U',
          RAM : '8 GB'
          // Add more features as needed
        }
      },
      product23: {
        image: 'img/download (4)u.jpg',
        features: {
          Price : '3,500',
          Length : '2m',
          Capacity: '65 W'
          // Add more features as needed
        }
      },
      product24: {
        image: 'img/41bOqkiIQAL.jpg',
        features: {
          Price : '1,000',
          Type : 'Wired',
          Color : 'Black'
          // Add more features as needed
        }
      },
      product25: {
        image: 'img/haier-13-cu-ft-digital-inverter-series-hrf398idb-rt-pakistan-priceoye-avs3u-500x500.webp',
        features: {
          Price : '118,000',
          Capacity : '14 cu ft | 398 LTR',
          Color : 'Red'
          // Add more features as needed
        }
      },
      product26: {
        image: 'img/haier-65-inch-4k-led-tv-le65u6900ug-pakistan-priceoye-860q5-500x500.webp',
        features: {
          // Add more features as needed
          Price : '149,999',
          Resolution : '3840×2160',
          Size : '65 Inches'
        }
      },
      product27: {
        image: 'img/haier-1-0-ton-pearl-inverter-series-ac-hsu-12hfpbg-013wusdc-w-pakistan-priceoye-jxrzg-500x500.webp',
        features: {
          Price : '122,000',
          Capacity : '1.0 Ton',
          Inverter: 'Yes'
          // Add more features as needed
        }
      },
      product28: {
        image: 'img/haier-2-0-ton-fixed-frequency-series-hsu-24ltc-013l-r-pakistan-priceoye-g3wnq-500x500.webp',
        features: {
          Price: '155,999',
          Capacity : '2.0 Ton',
          Inverter: 'Yes'
          // Add more features as needed
        }
      },
      product29: {
        image: 'img/245SD1.webp',
        features: {
          Price: '280,000',
          Door : 'Single Door Deep Freezer',
          Color : 'White'
          // Add more features as needed
        }
      },
      product30: {
        image: 'img/0004564_haier-20-ton-air-conditioner-hpu24c03-1.webp',
        features: {
          Price: '280,000',
          Capacity : '2 Ton',
          Color: 'White'
          // Add more features as needed
        }
      },
      product31: {
        image: 'img/S74935e352a544051bf3fad5143e5297c3.jpg_750x750.jpg_.webp',
        features: {
          Price: '1,299',
          Battery : '2 AA Cells',
          Color : 'White'
          // Add more features as needed
        }
      },
      product32: {
        image: 'img/32D2M.webp',
        features: {
          Price : '40,000',
          Size : '32 Inches',
          Warranty : '2 Years'
          // Add more features as needed
        }
      },
      product33: {
        image: 'img/HMN-32100EGB-11_1024x1024.webp',
        features: {
          Price : '38,000',
          Power : '1000W',
          Color : 'Black & Red'
          // Add more features as needed
        }
      },
      product34: {
        image: 'img/Haier-Microwave-Oven-HGL-20MXP7_1024x1024.webp',
        features: {
          Price : '20,000',
          Capacity : '25 Ltr',
          Watts : '900'
          // Add more features as needed
        }
      },
      product35: {
        image: 'img/HWM150-1789_b7a4b056-ccd3-4c75-a3b7-f7e599930e2e.webp',
        features: {
          Price : '102,500',
          Capacity : '15 Kg',
          Power : '220V/50Hz'
          // Add more features as needed
        }
      },
      product36: {
        image: 'img/hw70-bp10830.webp',
        features: {
          Price : '160,000',
          Capacity : '8 kg',
          Type : 'Automatic'
          // Add more features as needed
        }
      },
      product37: {
        image: 'img/hp 1.png',
        features: {
          Price: '370,000',
          Processor: 'Intel® Core™ i9-12900H (up to 5.0 GHz with Intel®)',
          RAM: '32 GB'
          // Add more features as needed
        }
      },
      product38: {
        image: 'img/hp 2.jpg',
        features: {
          Price: '83,600',
          Processor : 'Intel Core i9',
          RAM : '4 GB'
          // Add more features as needed
        }
      },
      product39: {
        image: 'img/HP EliteBook 840 laptop1656627866839356.png',
        features: {
          Price: '174,999',
          Processor : 'Intel® Core™ i7 5.2GHz',
          RAM : '16 GB'
          // Add more features as needed
        }
      },
      product40: {
        image: 'img/hp 4.png',
        features: {
          Price: '184,500',
          SSD : '1 TB',
          RAM : '64 GB'
          // Add more features as needed
        }
      },
      product41: {
        image: 'img/hp 6.jpg',
        features: {
          Price: '205,196',
          Processor : 'Intel® Core™ i5',
          RAM : '8 GB'
          // Add more features as needed
        }
      },
      product42: {
        image: 'img/HP Pavilion Aero laptop1656627817626836.png',
        features: {
          Price: '133,500',
          Processor : 'AMD Ryzen™',
          RAM : '16 GB'
          // Add more features as needed
        }
      },
      product43: {
        image: 'img/hp keyboard 1.jpg',
        features: {
          Price: '749',
          Light : 'Not Found',
          Body : 'Plastic'
          // Add more features as needed
        }
      },
      product44: {
        image: 'img/hp keyboard 3.jpg',
        features: {
          Price: '6,000',
          Light : 'RGB',
          Mechanical: '100%'
          // Add more features as needed
        }
      },
      product45: {
        image: 'img/hp keyboard 2.jpg',
        features: {
          Price: '6,000',
          Dimensions : '17.5 x 5.37 x 1.5 in',
          Type: 'Mechanical'
          // Add more features as needed
        }
      },
      product46: {
        image: 'img/hp mouse 2.jpg',
        features: {
          Price: '1,400',
          Light : 'Blue',
          Type : 'Gaming'
          // Add more features as needed
        }
      },
      product47: {
        image: 'img/hp mouse 3.jpg',
        features: {
          Price: '500',
          Wired: 'Yes',
          Color: 'Black'
          // Add more features as needed
        }
      },
      product48: {
        image: 'img/hp mouse 1.jpg',
        features: {
          Price: '11,999',
          Type: 'Wireless',
          Color: 'Black'
          // Add more features as needed
        }
      },
      product49: {
        image: 'img/hp monitor 1.jpg',
        features: {
          Price: '180,000',
          Resolution: 'FHD (1920 x 1080)',
            Display: 'IPS'
          // Add more features as needed
        }
      },
      product50: {
        image: 'img/hp monitor 2.jpg',
        features: {
          Price: '45,999',
          Resolution: '1920 x 1080 60 Hz',
          Brightness: '250 cd/m²'
          // Add more features as needed
        }
      },
      product51: {
        image: 'img/hp printer 1.jpg',
        features: {
          Price: '49,000',
          Speed: '19 ppm',
          Function: 'Print, Copy, Scan'
          // Add more features as needed
        }
      },
      product52: {
        image: 'img/hp printer 2.jpg',
        features: {
          Price: '83,900',
          Size: 'A4',
          Connectivity : 'USB'
          // Add more features as needed
        }
      },
      product53: {
        image: 'img/hp printer 3.jpg',
        features: {
          Price: '115,999',
          Speed: '800 MHz',
          Memory: '128 MB'
          // Add more features as needed
        }
      },
      product54: {
        image: 'img/hp printer 4.jpg',
        features: {
          price: '167,999',
          Color: 'White',
          Function: 'Print, Copy, Scan, Fax'
          // Add more features as needed
        }
      },
      product55: {
        image: 'img/hp omen.jpg',
        features: {
          Price: '450,000',
          Storage :'1 TB',
          RAM : '64GB'
          // Add more features as needed
        }
      },
      product56: {
        image: 'img/hp pc.jpg',
        features: {
          Price: '205,099',
          Storage : '256',
          RAM : '8'
          // Add more features as needed
        }
      },
      product57: {
        image: 'img/HP-PRO-G3-Core-i5-9th.jpg',
        features: {
          Price: '189,999',
          Storage : '1TB',
          Color : 'Black'
          // Add more features as needed
        }
      },
      product58: {
        image: 'img/lenovo-laptops-ideapad-slim-3i-gen-8-15-intel-hero.webp',
        features: {
          Price: '109,999',
          Processor : 'Up to 13th Gen Intel® Core™ i7-1355U',
          Storage: '256 GB SSD'
          // Add more features as needed
        }
      },
      product59: {
        image: 'img/lenovo-desktop-v530-amd-tower-gallery-02.webp',
        features: {
          Price: '140,999',
          Processor: 'Up to AMD Ryzen™ 7',
          Storage: '512 GB'
          // Add more features as needed
        }
      },
      product60: {
        image: 'img/5lenovo-laptop-lenovo-v330-15-hero (1).avif',
        features: {
          Price: '70,000',
          Processor: '6 th Generation Intel ® Core™ i3-6006U',
          RAM: '20 GB DDR4'
          // Add more features as needed
        }
      },
      product61: {
        image: 'img/D19-2.webp',
        features: {
          Price: '29,999',
          Display: '1.69” inch TFT LCD, 240 x 280 pixel resolution',
          Waterproof : 'Yes'
          // Add more features as needed
        }
      },
      product62: {
        image: 'img/44.jpeg',
        features: {
          Price: '10,000',
          Resolution: '240 x 240 pixels',
          Size : '18.5 inches'
          // Add more features as needed
        }
      },
      product63: {
        image: 'img/lenovo-smartwatch-lenovo-e1-pro-smartwatch-1637674840.avif',
        features: {
          Price: '9,000',
          Resolution: '240 x 240 pixels.',
          Waterproof: 'Yes'
          // Add more features as needed
        }
      },
      product64: {
        image: 'img/download (1).jpg',
        features: {
          Price: '110,999',
          Storage: 'Up to 256 GB',
          Memory : 'Up to 8 GB'
          // Add more features as needed
        }
      },
      product65: {
        image: 'img/download (2).jpg',
        features: {
          Price: '30,000',
          Processor : 'MediaTek® MT8766 (LTE models only)',
          Memory: '2GB'
          // Add more features as needed
        }
      },
      product66: {
        image: 'img/headioth5430ekvjkwqxubpvhdfe6ipzem045050.avif',
        features: {
          Price: '110,999',
          Storage: 'Up to 256GB',
          Memory : 'Up to 8GB'
          // Add more features as needed
        }
      },
      product67: {
        image: 'img/hphoneA60F91AC-F947-45B2-B708-6B7814C5BE63_400x300_1701993647499.avif',
        features: {
          Price: '30,000',
          Processor : 'MediaTek® MT8766 (LTE models only)',
          Memory: '2GB'
          // Add more features as needed
        }
      },
      product68: {
        image: 'img/gzbtyxygo1p424yarzhjljumonxvas271093.avif',
        features: {
          Price: '1,900',
          Length: '1.2m',
          Color: 'Black'
          // Add more features as needed
        }
      },
      product69: {
        image: 'img/s[peaEF38AECB-4D50-4268-8D40-884D337786AF.avif',
        features: {
          Price : '4,200',
          Backlight: 'Yes',
          Color : 'Red'
          // Add more features as needed
        }
      },
      product70: {
        image: 'img/pk-galaxy-s22-ultra-s908-413093-413093-sm-s908ezwgpkd-531032963.webp',
        features: {
          Price: '349,999',
          Storage : '256GB',
          RAM: '12GB'
          // Add more features as needed
        }
      },
      product71: {
        image: 'img/samsung-galaxy-a54-5g-pakistan-priceoye-vyzoh.jpg',
        features: {
          Price: '126,999',
          Storage : '128GB',
          RAM : '8 GB'
          // Add more features as needed
        }
      },
      product72: {
    image: 'img/large_samsung-galaxy-tab-s9-lite_3.jpg',
    features: {
      Price: '209,499',
      Storage : '128 GB',
      RAM : '8 GB'
      // Add more features as needed
    }
  },
  product73: {
    image: 'img/download.jpg',
    features: {
      Price: '299,999',
      Resolution : '3840 x 2160',
      CPU : 'Crystal Processor 4K'
      // Add more features as needed
    }
  },
  product74: {
    image: 'img/samsung-galaxy-watch-6-bluetooth-44mm-pakistan-priceoye-fq3kr-500x500.webp',
    features: {
      price: '54,300',
      Waterproof : 'Yes',
      Wifi: 'Yes'
      // Add more features as needed
    }
  },
  product75: {
    image: 'img/wireless-charger-pad-p1300-pakistan-priceoye-51z4p-500x500.webp',
    features: {
      Price: '5,500',
      Support: 'Mobile having wireless support',
      Color: 'Black'
      // Add more features as needed
    }
  },
  product76: {
    image: 'img/samsung-galaxy-buds-2-pro-pakistan-priceoye-bj4in-500x500.webp',
    features: {
      Price: '30,999',
      Bluetooth : 'Yes',
      Color: 'Black'
      // Add more features as needed
    }
  },
  product77: {
    image: 'img/samsung-battery-pack-power-bank-pakistan-priceoye-i58di-500x500.webp',
    features: {
      Price: '8,000',
      Battery : '10000mAh',
      Color : 'White'
      // Add more features as needed
    }
  },
  product78: {
    image: 'img/pk-galaxy-a04-sm-a045-sm-a045fzkdpkd-535138708.avif',
    features: {
      Price: '20,000',
      Processor: '2.35 Ghz Octa Core',
      RAM : '4 GB'
      // Add more features as needed
    }
  },
  product79: {
    image: 'img/SMN975GalaxyNote10BackPenAuraGlowThumbnail.jpeg',
    features: {
      Price: '180,000',
      Resolution :'2280 x 1080 (FHD+)',
      RAM : '8 GB'
      // Add more features as needed
    }
  },
  product80: {
    image: 'img/images.jpg',
    features: {
      Price: '108,400',
      Resolution : '3840 x 2160',
      Display : '43 inches'
      // Add more features as needed
    }
  },
  product81: {
    image: 'img/samsung-1-5-ton-ac-ar18nsfpfwk2pm-pakistan-priceoye-ky3mo.jpg',
    features: {
      Price: '100,000',
      Cappacity : '1.5ton',
      color: 'White'
      // Add more features as needed
    }
  },
  product82: {
    image: 'img/huawei-mate-40-pro-plus-price-200x300.png',
    features: {
      price: '97,700',
      Screen : '6.8 inches',
      Color : 'lightish Blue'
      // Add more features as needed
    }
  },
  product83: {
    image: 'img/nova-11.png',
    features: {
      price: '101,500',
      Processor : 'Octa-core (4x2.4 GHz Kryo 670 & 4x1.8 GHz Kryo 670)',
      OS : 'HarmonyOS 3.0'
      // Add more features as needed
    }
  },
  product84: {
    image: 'img/huawei-nova-Y61-500x500.jpeg',
    features: {
      Price: '40,000',
      Processor: 'Octa core',
      Battery : '4000mh'
      // Add more features as needed
    }
  },
  product85: {
    image: 'img/huawei-p30-lite-pakistan-priceoye-gglr3.jpg',
    features: {
      Price: '29,000',
      Processor : 'Octa-core (4x2.2 GHz Cortex-A73 & 4x1.7 GHz Cortex-A53)',
      Battery : '4000mh'
      // Add more features as needed
    }
  },
  product86: {
    image: 'img/Huawei-P50-Pro-1-1024x576.webp',
    features: {
      Price: '160,000',
      Display : 'OLED',
      RAM : '8 GB'
      // Add more features as needed
    }
  },
  product87: {
    image: 'img/huawei-y7a-pakistan-priceoye-waiub.jpg',
    features: {
      Price: '36,000',
      RAM : '4',
      Battery : '5000mh'
      // Add more features as needed
    }
  },
  product88: {
    image: 'img/freebuds4.png',
    features: {
      Price: '42,000',
      Waterproof: 'Yes',
      ANC: 'Yes'
      // Add more features as needed
    }
  },
  product89: {
    image: 'img/nova 8.jpg',
    features: {
      Price: '60,000',
      Display : '6.53inches',
      Battery : '4500mh'
      // Add more features as needed
    }
  },
  product90: {
    image: 'img/huawei-matebook-x-pro-2021-kv02.png',
    features: {
      Price: '300,000',
      Processor : 'Core i5 , i7',
      Design : 'Slim'
      // Add more features as needed
    }
  },
  product91: {
    image: 'img/huawei_matebook_13_traditional_laptop_1_-_tejar.jpg',
    features: {
      Price: '260,000',
      Display : '13 inches',
      Weight : '1.3kg'
      // Add more features as needed
    }
  },
  product92: {
    image: 'img/buds5i.jpg',
    features: {
      Price: '20,000',
      Body : 'Plastic',
      Color : 'Black,Silver,White'
      // Add more features as needed
    }
  },
  product93: {
    image: 'img/freeclip-kv.jpg',
    features: {
      Price: '10,900',
      Weight: '20g',
      ANC: 'Yes'
      // Add more features as needed
    }
  },
  product94: {
    image: 'img/led1.png',
    features: {
      Price: '1,999,900',
      Display: '32-Inches',
      Resolution: '4K'
      // Add more features as needed
    }
  },
  product95: {
    image: 'img/led2.png',
    features: {
      Price: '529,900',
      Type: 'QLed',
      RefreshRate: '144Hz'
      // Add more features as needed
    }
  },
  product96: {
    image: 'img/led3.png',
    features: {
      Price: '419,900',
      Type: 'Mini LED TV',
      RefreshRate: '144Hz'
      // Add more features as needed
    }
  },
  product97: {
    image: 'img/ac-stand.png',
    features: {
      Price: '299,900',
      Capacity: '2 Ton',
      Type: 'Floor Standing'
      // Add more features as needed
    }
  },
  product98: {
    image: 'img/ac1.png',
    features: {
      Price: '209,900',
      Type: 'DC Inverter',
      Color: 'White'
      // Add more features as needed
    }
  },
  product99: {
    image: 'img/ac2.png',
    features: {
      Price: '137,900',
      Wifi: 'Yes',
      Controller: 'Yes'
      // Add more features as needed
    }
  },
  product100: {
    image: 'img/a2-01-_-_.png',
    features: {
      Price: '25,000',
      Type: 'UV-C',
      Color: 'Black'
      // Add more features as needed
    }
  },
  product101: {
    image: 'img/wechatimg212.png',
    features: {
      price: '32,990',
      Compact :'2.76-inch ultra-slim',
      Color: 'Black'
      // Add more features as needed
    }
  },product102: {
    image: 'img/1_1_1.png',
    features: {
      Price: '159,900',
      Energy: 'Heat & Cool',
      Color: 'Pinkish White'
      // Add more features as needed
    }
  }
      // Add more products as needed
    };

    // Function to update product information based on selection
    function updateProductInfo(selectElement, infoElement) {
      const selectedProduct = selectElement.value;
      if (selectedProduct in productData) {
        const product = productData[selectedProduct];
        const imageHTML = `<img src="${product.image}" class="product-image mb-3" alt="Product Image">`;
        let featuresHTML = '<ul class="list-group">';
        for (const [feature, value] of Object.entries(product.features)) {
          featuresHTML += `<li class="list-group-item">${feature}: ${value}</li>`;
        }
        featuresHTML += '</ul>';
        infoElement.innerHTML = imageHTML + featuresHTML;
      } else {
        infoElement.innerHTML = '';
      }
    }

    // Event listeners for product selection
    productASelect.addEventListener('change', function() {
      updateProductInfo(this, productAInfo);
    });

    productBSelect.addEventListener('change', function() {
      updateProductInfo(this, productBInfo);
    });
