window.showSubProductInfo = function(subProductIndex) {
  const productId = getProductId();
  const product = products[productId];
  
  const currentImageName = document.querySelector('.image-name')?.textContent;
  const currentImage = product.images.find(img => img.name === currentImageName);
  
  if (!currentImage || !currentImage.subProducts) return;
  
  const subProduct = currentImage.subProducts[subProductIndex];
  const detailsContainer = document.getElementById('sub-product-details');
  
  detailsContainer.innerHTML = `
    <div style="background: linear-gradient(135deg, #f0f8ff 0%, #e0f0ff 100%); border-radius: 12px; padding: 2rem; margin-top: 1rem; border: 2px solid #2c5aa0;">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem;">
        <h4 style="font-size: 1.5rem; color: #2c5aa0; margin: 0;">${subProduct.name}</h4>
        <button onclick="closeSubProductInfo()" style="background: #2c5aa0; color: white; border: none; border-radius: 50%; width: 32px; height: 32px; cursor: pointer; font-size: 1.2rem; line-height: 1;">×</button>
      </div>
      
      <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 2rem; align-items: start;">
        <img src="${subProduct.image}" alt="${subProduct.name}" style="width: 100%; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
        
        <div>
          <p style="color: #555; font-size: 1rem; line-height: 1.6; margin-bottom: 1.5rem;">${subProduct.description}</p>
          
          ${subProduct.features && subProduct.features.length > 0 ? `
            <div style="margin-bottom: 1.5rem;">
              <h5 style="color: #2c5aa0; margin-bottom: 0.75rem;">Key Features:</h5>
              <ul style="list-style: none; padding: 0; margin: 0;">
                ${subProduct.features.map(feature => `
                  <li style="padding: 0.5rem 0; color: #666;">
                    <span style="color: #2c5aa0; margin-right: 0.5rem;">✓</span>${feature}
                  </li>
                `).join('')}
              </ul>
            </div>
          ` : ''}
          
          ${subProduct.specifications ? `
            <div>
              <h5 style="color: #2c5aa0; margin-bottom: 0.75rem;">Specifications:</h5>
              <table style="width: 100%; border-collapse: collapse; background: white; border-radius: 8px; overflow: hidden;">
                ${Object.entries(subProduct.specifications).map(([key, value]) => `
                  <tr style="border-bottom: 1px solid #e0e0e0;">
                    <td style="padding: 0.75rem; font-weight: 600; color: #333; width: 40%;">${key}</td>
                    <td style="padding: 0.75rem; color: #666;">${value}</td>
                  </tr>
                `).join('')}
              </table>
            </div>
          ` : ''}
        </div>
      </div>
    </div>
  `;
  
  detailsContainer.style.display = 'block';
  detailsContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
};

// Function to close sub-product info
window.closeSubProductInfo = function() {
  const detailsContainer = document.getElementById('sub-product-details');
  detailsContainer.style.display = 'none';
  detailsContainer.innerHTML = '';
};
const products = {
      'solar-power': {
        title: 'Solar Power Solutions',
        company: 'Powerfrill Technologies',
        location: 'Global',
        category: 'Renewable Energy',
        status: 'Available',
        description: 'Advanced photovoltaic systems designed to maximize energy efficiency and provide sustainable power solutions for residential and commercial applications. Our cutting-edge technology ensures optimal performance and long-term reliability.',
        images: [
                                 {
              src: 'images/solarpanel.webp',
              caption: 'Solar-powered electric vehicle showcasing clean transportation technology',
              name: 'Solar Panels',
              description: 'Revolutionary solar-powered electric vehicles that combine photovoltaic technology with advanced battery systems. Our solar cars feature integrated solar panels on the roof and hood, providing continuous charging while driving. With cutting-edge energy management systems, these vehicles can achieve extended range and reduced environmental impact, making them perfect for sustainable transportation solutions.',
              subProducts: [
                {
                  name: 'Mono Facial',
                  image: 'images/mono.webp',
                  description: 'Mono facial solar panels with single-sided light absorption technology.',
                  features: ['Single-sided efficiency', 'Cost-effective design', 'Standard installation'],
                  specifications: {
                    'Efficiency': 'Up to 20%',
                    'Power Output': '300W - 450W',
                    'Applications': 'Residential and Commercial'
                  }
                },
                {
                  name: 'Bi-Facial',
                  image: 'images/bifacial.webp',
                  description: 'Bi-facial solar panels with dual-sided light absorption for maximum energy generation.',
                  features: ['Dual-sided light capture', 'Ground reflection utilization', 'Higher energy yield'],
                  specifications: {
                    'Efficiency': 'Up to 22%',
                    'Power Output': '450W - 600W',
                    'Bifacial Gain': 'Up to 30% additional power'
                  }
                },
                {
                  name: 'Topcon',
                  image: 'images/topcon.webp',
                  description: 'Advanced TOPCon cell technology with superior passivation and efficiency.',
                  features: ['Next-gen cell technology', 'Ultra-high efficiency', 'Long-term stability'],
                  specifications: {
                    'Efficiency': 'Up to 22.5%',
                    'Power Output': '500W - 600W',
                    'Temperature Coefficient': '-0.26%/°C'
                  }
                }
              ],
            },
          {
            src: 'images/solarenergy.webp',
            caption: 'Solar charging station for electric vehicles with integrated energy storage',
            name: 'Solar Energy Storage Systems',
            description: 'Advanced solar charging infrastructure designed for electric vehicles with integrated energy storage capabilities. Our charging stations feature high-efficiency solar panels, smart grid connectivity, and battery storage systems that ensure reliable power supply even during peak demand. The stations include real-time monitoring, payment systems, and can operate independently or connected to the grid.',
            subProducts: [
              {
                name: 'Micro Power Banks',
                image: 'images/micro.webp',
                description: 'Compact micro power banks for portable energy storage and charging solutions.',
                features: ['Portable design', 'USB charging', 'Solar charging capability'],
                specifications: {
                  'Capacity': '10,000mAh - 30,000mAh',
                  'Output': '5V/2.4A',
                  'Weight': '150g - 500g',
                  'Applications': 'Portable devices, camping, outdoor activities'
                }
              },
              {
                name: 'Enterprise Power Banks',
                image: 'images/enter.webp',
                description: 'Large-scale enterprise power banks for commercial and industrial applications.',
                features: ['High capacity storage', 'Grid integration', 'Remote monitoring'],
                specifications: {
                  'Capacity': '100kWh - 500kWh',
                  'Output': 'AC/DC options',
                  'Applications': 'Commercial buildings, factories',
                  'Warranty': '10 years'
                }
              },
              {
                name: 'Energy Farm Banks',
                image: 'images/farm.webp',
                description: 'Utility-scale energy farm banks for renewable energy storage.',
                features: ['Massive capacity', 'Grid-scale storage', 'Advanced management'],
                specifications: {
                  'Capacity': '1MWh - 100MWh',
                  'Efficiency': 'Up to 95%',
                  'Applications': 'Solar farms, wind farms',
                  'Lifespan': '20+ years'
                }
              },
              {
                name: 'Custom Containerized Banks',
                image: 'images/custom.webp',
                description: 'Custom containerized energy storage banks for flexible deployment.',
                features: ['Modular design', 'Quick deployment', 'Pre-fabricated'],
                specifications: {
                  'Capacity': '250kWh - 2MWh per container',
                  'Dimensions': 'Standard shipping container',
                  'Applications': 'Remote locations, emergency backup',
                  'Delivery': 'Plug-and-play installation'
                }
              }
            ]
          },
          {
            src: 'images/clean.webp',
            caption: 'Modern residential solar panel installation with balcony integration',
            name: 'Autonomous Cleaning Robotic Systems',
            description: 'Elegant residential solar installations that seamlessly integrate with modern home architecture. Our systems feature sleek, low-profile panels that complement contemporary design while maximizing energy production. The balcony-integrated approach ensures optimal sun exposure while maintaining aesthetic appeal. Perfect for homeowners seeking both sustainability and style.',
            subProducts: [
              {
                name: 'Dobby R1',
                image: 'images/r1.webp',
                description: 'First-generation autonomous cleaning robot for residential solar panels.',
                features: ['Automatic cleaning schedule', 'Water-efficient', 'Weather resistant'],
                specifications: {
                  'Cleaning Speed': '10 panels/hour',
                  'Power Source': 'Solar powered',
                  'Weight': '8kg',
                  'Applications': 'Residential rooftops'
                }
              },
              {
                name: 'Dobby R2',
                image: 'images/r2.webp',
                description: 'Second-generation advanced cleaning robot with AI-powered navigation.',
                features: ['AI navigation', 'Enhanced efficiency', 'Smart scheduling'],
                specifications: {
                  'Cleaning Speed': '20 panels/hour',
                  'Navigation': 'AI-powered obstacle detection',
                  'Weight': '7kg',
                  'Upgrades': 'Improved battery life, better sensors'
                }
              }
            ]
          },
          {
            src: 'images/inverters.webp',
            caption: 'Complete solar power system with inverters and monitoring equipment',
            name: 'Inverters & Power Electronics',
            description: 'Comprehensive solar power systems featuring high-efficiency inverters, smart monitoring equipment, and advanced control systems. Our complete solutions include everything needed for residential or commercial installations: panels, inverters, mounting systems, monitoring software, and professional installation services. Designed for maximum efficiency and long-term reliability.',
            subProducts: [
              {
                name: 'On Grid Inverters',
                image: 'images/on.webp',
                description: 'Grid-tied inverters for connecting solar systems to the utility grid.',
                features: ['Grid synchronization', 'Net metering', 'High efficiency'],
                specifications: {
                  'Power Range': '3kW - 100kW',
                  'Efficiency': 'Up to 98%',
                  'Grid Interface': 'AC output',
                  'Applications': 'Grid-tied solar systems'
                }
              },
              {
                name: 'Off Grid Inverters',
                image: 'images/off.webp',
                description: 'Standalone inverters for off-grid solar power systems.',
                features: ['Battery integration', 'Standalone operation', 'Power management'],
                specifications: {
                  'Power Range': '1kW - 50kW',
                  'Battery Support': 'Yes',
                  'Applications': 'Remote locations, cabins',
                  'Features': 'Load management, battery charging'
                }
              },
              {
                name: 'Hybrid Inverters',
                image: 'images/hybrid.webp',
                description: 'Hybrid inverters for both grid and battery backup systems.',
                features: ['Grid-tied + battery backup', 'Seamless switching', 'Smart load management'],
                specifications: {
                  'Power Range': '3kW - 50kW',
                  'Modes': 'Grid, Battery, Hybrid',
                  'Applications': 'Home backup systems',
                  'Features': 'Load shedding, peak shaving'
                }
              },
              {
                name: 'Solar Net Meters',
                image: 'images/meter.webp',
                description: 'Net metering devices for tracking solar energy production.',
                features: ['Bidirectional metering', 'Real-time monitoring', 'Data logging'],
                specifications: {
                  'Accuracy': 'Class 1.0',
                  'Communication': 'WiFi, Modbus',
                  'Applications': 'Energy monitoring',
                  'Features': 'Export/import tracking'
                }
              },
              {
                name: 'Earthing & Lightning Arresters',
                image: 'images/light.webp',
                description: 'Protection devices for solar installations.',
                features: ['Surge protection', 'Lightning protection', 'Grounding systems'],
                specifications: {
                  'Protection Level': 'CAT III',
                  'Voltage Rating': 'Up to 1000V',
                  'Applications': 'PV systems protection',
                  'Standards': 'IEC 61643-11'
                }
              },
              {
                name: 'Scada & Data Logger Systems',
                image: 'images/scada.webp',
                description: 'Monitoring and data acquisition systems for solar installations.',
                features: ['Real-time monitoring', 'Data logging', 'Remote access'],
                specifications: {
                  'Communication': 'Ethernet, 4G, WiFi',
                  'Data Storage': 'Cloud and local',
                  'Applications': 'Monitoring and analytics',
                  'Features': 'Alerts, reports, dashboards'
                }
              }
            ]
          },
          {
            src: 'images/plant.webp',
            caption: 'Renewable energy infrastructure and power distribution network',
            name: 'Plant Efficency Management Systems',
            description: 'Large-scale renewable energy infrastructure projects that transform how communities generate and distribute power. Our infrastructure solutions include solar farms, energy storage facilities, smart grid technology, and distribution networks. These projects provide clean, reliable energy to thousands of homes and businesses while reducing carbon footprint and energy costs.',
            subProducts: [
              {
                name: 'Single Axis Tracker',
                image: 'images/single.webp',
                description: 'Single-axis solar tracking system for optimized sun exposure.',
                features: ['E-W tracking', 'Increased yield', 'Robust design'],
                specifications: {
                  'Tracking Range': '180°',
                  'Gain': 'Up to 25% more energy',
                  'Installation': 'Rooftop or ground mount',
                  'Applications': 'Solar farms, commercial installations'
                }
              },
              {
                name: 'Dual Axis Tracker',
                image: 'images/dual.webp',
                description: 'Dual-axis tracking system for maximum solar energy capture.',
                features: ['Full sun tracking', 'Maximum efficiency', 'Advanced algorithms'],
                specifications: {
                  'Tracking Range': '360° horizontal, 90° vertical',
                  'Gain': 'Up to 40% more energy',
                  'Motor Type': 'Dual motor servo',
                  'Applications': 'High-performance installations'
                }
              },
              {
                name: 'Weather Mitigation System',
                image: 'images/weather.webp',
                description: 'Weather protection and monitoring systems for solar installations.',
                features: ['Automatic stow', 'Wind protection', 'Weather monitoring'],
                specifications: {
                  'Wind Speed': 'Up to 90 mph',
                  'Monitoring': 'Real-time weather data',
                  'Response': 'Automatic activation',
                  'Applications': 'Protection during storms'
                }
              }
            ]
          },
          {
            src: 'images/structure.webp',
            caption: 'Solar roof installation on commercial building with energy monitoring',
            name: 'Panel Mounting Structures',
            description: 'Innovative commercial solar roof installations that maximize energy production for businesses. Our systems feature durable, high-efficiency panels designed to withstand harsh weather conditions while providing optimal performance. Integrated energy monitoring and management systems allow businesses to track energy usage, optimize savings, and reduce operational costs.',
            subProducts: [
              {
                name: 'Computer Aided Frame Work',
                image: 'images/computer.webp',
                description: 'Computer-designed mounting framework for optimal panel installation.',
                features: ['CAD design', 'Precision engineering', 'Custom fit'],
                specifications: {
                  'Material': 'Aluminum/Steel',
                  'Design': 'CAD optimized',
                  'Applications': 'Custom installations',
                  'Features': 'Load calculations, structural analysis'
                }
              },
              {
                name: 'Pre Treated Steel Frames',
                image: 'images/pre.webp',
                description: 'Pre-treated steel mounting frames for durability and corrosion resistance.',
                features: ['Corrosion resistant', 'High strength', 'Long lifespan'],
                specifications: {
                  'Coating': 'Galvanized/Powder coated',
                  'Warranty': '25 years',
                  'Applications': 'Ground mount systems',
                  'Features': 'Weather resistant, rust prevention'
                }
              },
              {
                name: 'Prefabricated Mounting Structures',
                image: 'images/fabric.webp',
                description: 'Pre-fabricated mounting systems for quick and easy installation.',
                features: ['Fast installation', 'Modular design', 'Cost-effective'],
                specifications: {
                  'Assembly Time': '50% faster',
                  'Components': 'Pre-cut and pre-drilled',
                  'Applications': 'Standard installations',
                  'Features': 'Easy to install, reduced labor costs'
                }
              }
            ]
          }
        ],
      },
      'green-hydrogen': {
        title: 'Green Hydrogen Systems',
        company: 'Powerfrill Technologies',
        location: 'Global',
        category: 'Clean Energy',
        status: 'Available',
        description: 'Revolutionary hydrogen production technology using renewable energy sources to create clean, sustainable fuel for the future. Our systems provide efficient electrolysis with zero carbon emissions.',
        images: [
          {
            src: 'images/hydro.webp',
            caption: 'Advanced green hydrogen production facility with PEM electrolysis technology',
            name: 'Commercial Hydrogen Plants',
            description: 'State-of-the-art green hydrogen production facilities utilizing Proton Exchange Membrane (PEM) electrolysis technology. Our facilities are powered entirely by renewable energy sources, ensuring zero-carbon hydrogen production. The advanced PEM electrolyzers offer high efficiency, rapid response times, and can scale from small modular units to large industrial installations. Perfect for creating clean fuel for transportation, industry, and energy storage applications.'
          },
          {
            src: 'images/demand.webp',
            caption: 'Hydrogenation process equipment for clean fuel production',
            name: 'On Demand Hydrogen Generators',
            description: 'Specialized hydrogenation equipment designed for clean fuel production processes. Our systems utilize green hydrogen to convert various feedstocks into sustainable fuels and chemicals. The equipment features advanced catalysts, precise temperature and pressure control, and automated process monitoring. Ideal for producing clean aviation fuel, marine fuel, and chemical feedstocks while maintaining the highest environmental standards.'
          },
          {
            src: 'images/syn.webp',
            caption: 'Hydrogen storage and distribution infrastructure',
            name: 'Micro Syngas Generators',
            description: 'Advanced hydrogen storage and distribution infrastructure designed for safe, efficient handling of green hydrogen. Our storage systems include high-pressure tanks, cryogenic storage options, and underground storage solutions. The distribution network features specialized pipelines, compression stations, and delivery systems. Built with safety as the top priority, these systems ensure reliable hydrogen supply for industrial, commercial, and residential applications.'
          },
          {
            src: 'images/mcp.webp',
            caption: 'Renewable energy integration for zero-carbon hydrogen production',
            name: 'Micro Hydrogen Plants',
            description: 'Seamless integration of renewable energy sources with hydrogen production systems for truly zero-carbon operations. Our integration solutions include solar panels, wind turbines, and energy storage systems that power electrolyzers directly. Smart energy management systems optimize power usage, ensuring maximum efficiency and minimal waste. This approach creates a completely sustainable hydrogen production ecosystem.'
          },
        ],
        features: [
          'High-efficiency PEM electrolysis technology',
          'Renewable energy integration for zero-carbon production',
          'Modular design for scalable hydrogen production',
          'Advanced safety systems and monitoring',
          'Integration with existing renewable energy infrastructure'
        ],
        technologies: [
          'PEM Electrolysis', 'Renewable Integration', 'Modular Design', 
          'Safety Systems', 'Smart Controls', 'Zero Emissions', 
          'ISO Certified', 'CE Marked'
        ]
      },
      'energy-storage': {
        title: 'Batteries & Energy Storage',
        company: 'Powerfrill Technologies',
        location: 'Global',
        category: 'Energy Storage',
        status: 'Available',
        description: 'High-capacity energy storage solutions that ensure reliable power supply and optimize energy management for modern applications. Our advanced battery systems provide long-lasting performance.',
        images: [
          {
            src: 'images/bess.webp',
            caption: 'High-capacity lithium-ion battery systems for energy storage',
            name: 'Battery Energy Storage Systems (BESS)',
            description: 'Advanced lithium-ion battery systems engineered for maximum energy density and long-term reliability. Our battery solutions feature cutting-edge cell technology, intelligent battery management systems, and thermal management for optimal performance. With over 10,000 charge cycles and advanced safety features, these systems provide reliable energy storage for residential, commercial, and industrial applications. Perfect for grid-tie, off-grid, and hybrid energy systems.'
          },
          
          {
            src: 'images/special.webp',
            caption: 'Complete energy storage system with inverters and controls',
            name: 'Special Purpose Battery Packs',
            description: 'Comprehensive energy storage systems that include everything needed for complete energy management. Our complete solutions feature high-efficiency inverters, battery banks, monitoring systems, and control software. The integrated approach ensures seamless operation, optimal performance, and easy maintenance. Designed for both new installations and retrofitting existing renewable energy systems.'
          },
          {
            src: 'images/utility.webp',
            caption: 'Commercial energy storage facility with multiple battery banks',
            name: 'Utility Energy Storage',
            description: 'Large-scale commercial energy storage facilities designed for industrial and utility applications. Our facilities feature multiple battery banks, advanced power electronics, and sophisticated control systems. These installations provide grid services, peak shaving, and renewable energy integration on a massive scale. Built for reliability, efficiency, and long-term operation in demanding commercial environments.',
            subProducts: [
              {
                name: 'Mobile Power Banks',
                image: 'images/power.webp',
                description: 'Mobile energy storage solutions for temporary power needs.',
                features: ['Portable', 'Quick deployment', 'Versatile'],
                specifications: {
                  'Capacity': '50kWh - 500kWh',
                  'Mobility': 'Trailer-mounted or containerized',
                  'Applications': 'Events, construction, emergency backup',
                  'Features': 'Plug-and-play installation'
                }
              },
              {
                name: 'Utility Energy Banks',
                image: 'images/ueb.webp',
                description: 'Large-scale utility energy banks for grid applications.',
                features: ['Grid-scale capacity', 'Multiple banks', 'Centralized control'],
                specifications: {
                  'Capacity': '1MWh - 100MWh',
                  'Applications': 'Grid services, peak shaving',
                  'Integration': 'Grid-connected',
                  'Control': 'Centralized management system'
                }
              },
              {
                name: 'Graphene Batteries',
                image: 'images/graph.webp',
                description: 'Next-generation graphene battery technology for superior performance.',
                features: ['Ultra-fast charging', 'High capacity', 'Long lifespan'],
                specifications: {
                  'Charge Time': '< 10 minutes',
                  'Cycle Life': '20,000+ cycles',
                  'Energy Density': '300+ Wh/kg',
                  'Technology': 'Graphene electrode'
                }
              }
            ]
          },
          {
            src: 'images/tss.webp',
            caption: 'Renewable energy storage infrastructure and power management systems',
            name: 'Thermal Energy Storage Systems',
            description: 'Robust renewable energy storage infrastructure designed to support large-scale renewable energy projects. Our infrastructure includes battery storage systems, power management solutions, and grid integration technology. The systems are engineered for high reliability, scalability, and efficient energy management. Ideal for utility-scale solar and wind farms requiring dependable energy storage solutions.',
            subProducts: [
              {
                name: 'Salt, Silica - Thermal Batteries',
                image: 'images/salt.webp',
                description: 'Advanced thermal batteries using salt and silica for high-temperature energy storage.',
                features: ['High temperature', 'Long duration', 'Low cost'],
                specifications: {
                  'Temperature': 'Up to 600°C',
                  'Storage Duration': '6-12 hours',
                  'Efficiency': 'Up to 95%',
                  'Applications': 'Solar thermal, industrial heat'
                }
              },
              {
                name: 'Oil - Thermal Batteries',
                image: 'images/oil.webp',
                description: 'Oil-based thermal battery systems for intermediate temperature storage.',
                features: ['Medium temperature', 'Flexible design', 'Proven technology'],
                specifications: {
                  'Temperature': '150-400°C',
                  'Storage Duration': '4-8 hours',
                  'Efficiency': 'Up to 90%',
                  'Applications': 'Process heat, combined heat and power'
                }
              },
              {
                name: 'Composites - Thermal Batteries',
                image: 'images/composite.webp',
                description: 'Composite material thermal batteries for enhanced performance.',
                features: ['Advanced materials', 'Optimized storage', 'Customizable'],
                specifications: {
                  'Temperature Range': '100-500°C',
                  'Storage Duration': '4-24 hours',
                  'Efficiency': 'Up to 93%',
                  'Applications': 'Variable temperature requirements'
                }
              }
            ]
          }
        ],
        features: [
          'Lithium-ion technology with 10,000+ cycle life',
          'Smart energy management and load balancing',
          'Grid-tie and off-grid compatibility',
          'Real-time monitoring and remote diagnostics',
          'Modular design for easy expansion'
        ],
        technologies: [
          'Lithium-ion', 'Smart Management', 'Grid Integration', 
          'Remote Monitoring', 'Modular Design', 'Long Cycle Life', 
          'UL Listed', 'FCC Certified'
        ]
      },
      'thermal-generator': {
        title: 'Solar Thermal Generator',
        company: 'Powerfrill Technologies',
        location: 'Global',
        category: 'Thermal Energy',
        status: 'Available',
        description: 'Cutting-edge thermal energy systems that convert solar radiation into usable heat and electricity with maximum efficiency. Our systems provide both thermal and electrical energy output.',
        images: [
          {
            src: 'images/dish.webp',
            caption: 'High-efficiency solar thermal generator with parabolic collectors',
            name: 'Parabolic Generators',
            description: 'High-efficiency solar thermal generators featuring advanced parabolic collectors that concentrate sunlight to generate both heat and electricity. Our systems achieve over 80% efficiency by converting solar radiation into usable thermal energy and electrical power. The parabolic collectors track the sun throughout the day, maximizing energy capture. Perfect for industrial applications requiring both thermal and electrical energy.',
            
          },
          {
            src: 'images/para.webp',
            caption: 'Thermal energy storage system for continuous power generation',
            name: 'Single Focal Dish Generators',
            description: 'Advanced thermal energy storage systems that enable continuous power generation even when the sun is not shining. Our storage solutions use molten salt technology to store heat at high temperatures, allowing for 24/7 operation. The systems feature heat exchangers, pumps, and control systems that manage energy flow efficiently. Ideal for providing consistent power output and grid stability.',
            
          },
          {
            src: 'images/helio.webp',
            caption: 'Backup gas generator integrated with thermal system',
            name: 'Micro Heliostat',
            description: 'Hybrid thermal systems that integrate backup gas generators for enhanced reliability and flexibility. Our integrated approach combines solar thermal generation with gas-fired backup systems, ensuring continuous operation during extended cloudy periods or high demand. The systems feature smart controls that automatically switch between energy sources based on availability and demand.',
            
          },
          {
            src: 'images/hsp.webp',
            caption: 'Complete thermal power system with heat exchangers',
            name: 'Helio stat Plants',
            description: 'Comprehensive thermal power systems that include all components needed for complete energy generation. Our systems feature parabolic collectors, heat exchangers, steam turbines, generators, and control systems. The integrated approach ensures optimal performance, easy maintenance, and reliable operation. Designed for both standalone operation and integration with existing power infrastructure.'
          }
        ],
        features: [
          'High-temperature solar collectors with 80%+ efficiency',
          'Dual output: thermal heat and electrical power',
          'Thermal storage for 24/7 operation',
          'Industrial and commercial applications',
          'Low maintenance and long service life'
        ],
        technologies: [
          'Parabolic Collectors', 'Thermal Storage', 'Heat Exchangers', 
          'Steam Turbines', 'Control Systems', 'High Efficiency', 
          'ASME Certified', 'ISO 9001'
        ]
      },
      'micro-heliostats': {
        title: 'Automatic Battery',
        company: 'Powerfrill Technologies',
        location: 'Global',
        category: 'Solar Tracking',
        status: 'Available',
        description: 'Precision solar tracking mirrors that concentrate sunlight for enhanced energy collection and improved solar system performance. Our heliostats provide accurate sun tracking.',
        images: [
          {
            src: 'images/aero.png',
            caption: 'Modular battery storage units with smart management systems',
            name: 'Aerospace Battery Packs ',
            description: 'Flexible modular battery storage solutions that can be easily expanded to meet growing energy demands. Our modular systems feature plug-and-play installation, smart energy management, and scalable architecture. Each module includes integrated monitoring, safety systems, and communication capabilities. The modular design allows for easy maintenance, replacement, and system upgrades without disrupting overall operations.'
          },
          {
            src: 'images/auto.png',
            caption: 'Grid-tie energy storage solution with monitoring capabilities',
            name: 'Automative Battery Packs',
            description: 'Sophisticated grid-tie energy storage solutions designed to optimize energy usage and provide backup power. Our systems feature bidirectional inverters, smart grid communication, and advanced load management. Real-time monitoring and control systems allow for peak shaving, demand response, and time-of-use optimization. Perfect for reducing energy costs while providing reliable backup power during outages.'
          },
        ],
        features: [
          'Precision dual-axis solar tracking system',
          'High-reflectivity mirrors with 95%+ efficiency',
          'Weather-resistant design for outdoor operation',
          'Smart control system with GPS positioning',
          'Modular installation for various applications'
        ],
        technologies: [
          'Dual-axis Tracking', 'High-reflectivity Mirrors', 'GPS Control', 
          'Weather Resistant', 'Modular Design', 'Smart Controls', 
          'CE Certified', 'IEC Standards'
        ]
      }
    };

    function getProductId() {
      const urlParams = new URLSearchParams(window.location.search);
      return urlParams.get('id') || 'solar-power';
    }

    function loadProduct() {
      const productId = getProductId();
      const product = products[productId];
      
      if (!product) {
        console.error('Product not found:', productId);
        return;
      }

      document.getElementById('product-title').textContent = product.title;
      document.getElementById('product-company').textContent = product.company;
      document.getElementById('product-location').textContent = product.location;
      document.getElementById('product-category').textContent = product.category;
      document.getElementById('product-status').textContent = product.status;
      document.getElementById('product-description').textContent = product.description;

      const mainImage = document.getElementById('main-product-image');
      const thumbnailsContainer = document.getElementById('product-thumbnails');
      const imageCaption = document.getElementById('image-caption');
      const productDescription = document.getElementById('product-description');
      const imageInfoContainer = document.getElementById('image-info-container');
      
      if (product.images && product.images.length > 0) {
        mainImage.src = product.images[0].src;
        mainImage.alt = product.images[0].name;
        imageCaption.innerHTML = `
          <h4 class="image-name">${product.images[0].name}</h4>
          <p class="image-description">${product.images[0].caption}</p>
        `;
        
        displayImageInfo(product.images[0], imageInfoContainer, productDescription);
        
        thumbnailsContainer.innerHTML = product.images.map((imageData, index) => `
          <div class="thumbnail-item ${index === 0 ? 'active' : ''}" data-src="${imageData.src}" data-name="${imageData.name}" data-caption="${imageData.caption}">
            <img src="${imageData.src}" alt="${imageData.name}" class="thumbnail-image">
            <div class="thumbnail-name">${imageData.name}</div>
          </div>
        `).join('');
        
        thumbnailsContainer.querySelectorAll('.thumbnail-item').forEach((item, index) => {
          item.addEventListener('click', function() {
            console.log('Thumbnail clicked:', index);
            const src = this.getAttribute('data-src');
            const name = this.getAttribute('data-name');
            const caption = this.getAttribute('data-caption');
            console.log('Changing to image:', { src, name, caption });
            changeMainImage(src, name, caption, this);
          });
        });
      }
    }

     function displayImageInfo(imageData, container, descriptionElement) {
       const productId = getProductId();
       const product = products[productId];
       const currentImage = product.images.find(img => img.src === imageData.src || img.name === imageData.name);
       
       if (!currentImage) return;
       descriptionElement.style.opacity = '0.5';
       
       setTimeout(() => {
         descriptionElement.textContent = currentImage.description;
         descriptionElement.style.opacity = '1';
         
         const subProductsContainer = document.getElementById('sub-products');
         if (currentImage.subProducts && currentImage.subProducts.length > 0) {
           subProductsContainer.innerHTML = `
             <div style="margin-top: 2rem;">
               <h4 style="font-size: 1.1rem; margin-bottom: 1rem; color: #2c5aa0;">Sub-Products:</h4>
               <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin-top: 1rem;">
                 ${currentImage.subProducts.map((subProduct, index) => `
                   <div class="sub-product-item" data-index="${index}" style="cursor: pointer; border: 2px solid #e0e0e0; border-radius: 12px; padding: 1rem; transition: all 0.3s; background: white;">
                     <img src="${subProduct.image}" alt="${subProduct.name}" style="width: 100%; height: 150px; object-fit: cover; border-radius: 8px; margin-bottom: 0.75rem;">
                     <h5 style="margin: 0; color: #2c5aa0; font-size: 1rem; text-align: center;">${subProduct.name}</h5>
                   </div>
                 `).join('')}
               </div>
               <div id="sub-product-details" style="margin-top: 2rem; display: none;"></div>
             </div>
           `;
           subProductsContainer.style.display = 'block';
           
           subProductsContainer.querySelectorAll('.sub-product-item').forEach(item => {
             item.addEventListener('click', function() {
               const index = parseInt(this.getAttribute('data-index'));
               showSubProductInfo(index);
             });
             
             item.addEventListener('mouseover', function() {
               this.style.borderColor = '#2c5aa0';
               this.style.boxShadow = '0 4px 12px rgba(44, 90, 160, 0.1)';
             });
             
             item.addEventListener('mouseout', function() {
               this.style.borderColor = '#e0e0e0';
               this.style.boxShadow = 'none';
             });
           });
         } else {
           subProductsContainer.style.display = 'none';
         }
         
         // Display image-specific features if available
         const imageFeaturesContainer = document.getElementById('image-features');
         if (currentImage.features && currentImage.features.length > 0) {
           imageFeaturesContainer.innerHTML = `
             <div style="margin-top: 2rem;">
               <h4 style="font-size: 1.1rem; margin-bottom: 1rem; color: #2c5aa0;">Product Features:</h4>
               <ul style="list-style: none; padding: 0;">
                 ${currentImage.features.map(feature => `
                   <li style="padding: 0.75rem; background: #f8f9fa; margin-bottom: 0.5rem; border-radius: 8px; border-left: 3px solid #2c5aa0;">
                     <span style="color: #2c5aa0; margin-right: 0.5rem;">✓</span>${feature}
                   </li>
                 `).join('')}
               </ul>
             </div>
           `;
           imageFeaturesContainer.style.display = 'block';
         } else {
           imageFeaturesContainer.style.display = 'none';
         }
         
         // Display specifications if available
         const specificationsContainer = document.getElementById('image-specifications');
         if (currentImage.specifications) {
           specificationsContainer.innerHTML = `
             <div style="margin-top: 2rem;">
               <h4 style="font-size: 1.1rem; margin-bottom: 1rem; color: #2c5aa0;">Technical Specifications:</h4>
               <table style="width: 100%; border-collapse: collapse;">
                 ${Object.entries(currentImage.specifications).map(([key, value]) => `
                   <tr style="border-bottom: 1px solid #e0e0e0;">
                     <td style="padding: 0.75rem; font-weight: 600; color: #333; width: 40%;">${key}</td>
                     <td style="padding: 0.75rem; color: #666;">${value}</td>
                   </tr>
                 `).join('')}
               </table>
             </div>
           `;
           specificationsContainer.style.display = 'block';
         } else {
           specificationsContainer.style.display = 'none';
         }
       }, 150);
     }

         // Function to change main image
     function changeMainImage(imageSrc, imageName, imageCaption, thumbnailElement) {
       const mainImage = document.getElementById('main-product-image');
       const captionElement = document.getElementById('image-caption');
       const descriptionElement = document.getElementById('product-description');
       const imageInfoContainer = document.getElementById('image-info-container');
       
       // Get the current product to find the image data
       const productId = getProductId();
       const product = products[productId];
       const currentImage = product.images.find(img => img.src === imageSrc || img.name === imageName);
       
       // Add fade effect
       descriptionElement.style.opacity = '0.5';
       
       setTimeout(() => {
         mainImage.src = imageSrc;
         mainImage.alt = imageName;
         captionElement.innerHTML = `
           <h4 class="image-name">${imageName}</h4>
           <p class="image-description">${imageCaption}</p>
         `;
         
         if (currentImage) {
           descriptionElement.textContent = currentImage.description;
           
           // Display sub-products if available
           const subProductsContainer = document.getElementById('sub-products');
           if (currentImage.subProducts && currentImage.subProducts.length > 0) {
             subProductsContainer.innerHTML = `
               <div style="margin-top: 2rem;">
                 <h4 style="font-size: 1.1rem; margin-bottom: 1rem; color: #2c5aa0;">Sub-Products:</h4>
                 <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin-top: 1rem;">
                   ${currentImage.subProducts.map((subProduct, index) => `
                     <div class="sub-product-item" data-index="${index}" style="cursor: pointer; border: 2px solid #e0e0e0; border-radius: 12px; padding: 1rem; transition: all 0.3s; background: white;">
                       <img src="${subProduct.image}" alt="${subProduct.name}" style="width: 100%; height: 150px; object-fit: cover; border-radius: 8px; margin-bottom: 0.75rem;">
                       <h5 style="margin: 0; color: #2c5aa0; font-size: 1rem; text-align: center;">${subProduct.name}</h5>
                     </div>
                   `).join('')}
                 </div>
                 <div id="sub-product-details" style="margin-top: 2rem; display: none;"></div>
               </div>
             `;
             subProductsContainer.style.display = 'block';
             
             // Add event listeners to sub-products
             subProductsContainer.querySelectorAll('.sub-product-item').forEach(item => {
               item.addEventListener('click', function() {
                 const index = parseInt(this.getAttribute('data-index'));
                 showSubProductInfo(index);
               });
               
               item.addEventListener('mouseover', function() {
                 this.style.borderColor = '#2c5aa0';
                 this.style.boxShadow = '0 4px 12px rgba(44, 90, 160, 0.1)';
               });
               
               item.addEventListener('mouseout', function() {
                 this.style.borderColor = '#e0e0e0';
                 this.style.boxShadow = 'none';
               });
             });
           } else {
             subProductsContainer.style.display = 'none';
           }
           
           // Display image-specific features if available
           const imageFeaturesContainer = document.getElementById('image-features');
           if (currentImage.features && currentImage.features.length > 0) {
             imageFeaturesContainer.innerHTML = `
               <div style="margin-top: 2rem;">
                 <h4 style="font-size: 1.1rem; margin-bottom: 1rem; color: #2c5aa0;">Product Features:</h4>
                 <ul style="list-style: none; padding: 0;">
                   ${currentImage.features.map(feature => `
                     <li style="padding: 0.75rem; background: #f8f9fa; margin-bottom: 0.5rem; border-radius: 8px; border-left: 3px solid #2c5aa0;">
                       <span style="color: #2c5aa0; margin-right: 0.5rem;">✓</span>${feature}
                     </li>
                   `).join('')}
                 </ul>
               </div>
             `;
             imageFeaturesContainer.style.display = 'block';
           } else {
             imageFeaturesContainer.style.display = 'none';
           }
           
           // Display specifications if available
           const specificationsContainer = document.getElementById('image-specifications');
           if (currentImage.specifications) {
             specificationsContainer.innerHTML = `
               <div style="margin-top: 2rem;">
                 <h4 style="font-size: 1.1rem; margin-bottom: 1rem; color: #2c5aa0;">Technical Specifications:</h4>
                 <table style="width: 100%; border-collapse: collapse;">
                   ${Object.entries(currentImage.specifications).map(([key, value]) => `
                     <tr style="border-bottom: 1px solid #e0e0e0;">
                       <td style="padding: 0.75rem; font-weight: 600; color: #333; width: 40%;">${key}</td>
                       <td style="padding: 0.75rem; color: #666;">${value}</td>
                     </tr>
                   `).join('')}
                 </table>
               </div>
             `;
             specificationsContainer.style.display = 'block';
           } else {
             specificationsContainer.style.display = 'none';
           }
         }
         
         descriptionElement.style.opacity = '1';
       }, 150);
       
       // Update active thumbnail
       document.querySelectorAll('.thumbnail-item').forEach(item => {
         item.classList.remove('active');
       });
       thumbnailElement.classList.add('active');
     }

    // Initialize page
    document.addEventListener('DOMContentLoaded', function() {
      console.log('Product detail page loaded');
      loadProduct();
      
      // Sidebar functionality
      const menuToggle = document.getElementById('menu-toggle');
      const sidebar = document.getElementById('sidebar');
      const closeSidebar = document.getElementById('close-sidebar');
      const overlayBg = document.getElementById('overlay-bg');

      menuToggle.addEventListener('click', () => {
        sidebar.classList.add('open');
        overlayBg.classList.add('active');
      });

      closeSidebar.addEventListener('click', () => {
        sidebar.classList.remove('open');
        overlayBg.classList.remove('active');
      });

      overlayBg.addEventListener('click', () => {
        sidebar.classList.remove('open');
        overlayBg.classList.remove('active');
      });
    });
// ===== GSAP Smooth Animations for Product Page =====

// ---- Helper Animation Function ----
function animateSection(section, duration = 0.6) {
  if (!section) return;
  gsap.fromTo(
    section,
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration, ease: "power2.out", clearProps: "all" }
  );
}

// ---- Product Variant Animation (only triggers on variant click) ----
function animateVariantChange() {
  const mainImage = document.querySelector("#main-product-image");
  const caption = document.querySelector("#image-caption");
  const desc = document.querySelector("#product-description");
  [mainImage, caption, desc].forEach(el => animateSection(el, 0.5));
}

// ---- Sub-Product Animation (only triggers on sub-product click) ----
function animateSubProductDetails(clickedItem) {
  const subProductsSection = document.querySelector("#sub-products");
  const featuresSection = document.querySelector("#image-features");
  const specsSection = document.querySelector("#image-specifications");

  gsap.to([featuresSection, specsSection], {
    opacity: 0,
    y: 30,
    duration: 0.4,
    ease: "power2.inOut",
    onComplete: () => {
      document.querySelectorAll(".sub-product-item").forEach(sp => sp.classList.remove("active"));
      clickedItem.classList.add("active");

      [subProductsSection, featuresSection, specsSection].forEach(section => {
        if (section && section.style.display !== "none") {
          animateSection(section, 0.7);
        }
      });
    }
  });
}



// ---- Event Delegation ----
document.addEventListener("click", e => {
  const variant = e.target.closest(".thumbnail-item");
  const subProduct = e.target.closest(".sub-product-item");

  if (variant) animateVariantChange();
  else if (subProduct) animateSubProductDetails(subProduct);
});


// ===== Auto-sliding Variant Carousel (responsive, pauses on hover) =====
(function initAutoSlidingVariants(){
  const sliderWrapper = document.getElementById('thumbnail-slider');
  const track = document.getElementById('product-thumbnails');
  if (!sliderWrapper || !track) return;

  let slideIndex = 0; // counts across duplicated items for seamless loop
  let intervalId = null;
  let itemsPerView = 1;
  const originalCount = track.children.length;
  if (originalCount <= 1) return; // nothing to slide

  // Duplicate nodes to create an infinite loop illusion
  const clones = Array.from(track.children).map(node => node.cloneNode(true));
  clones.forEach(clone => track.appendChild(clone));

  function getGap() {
    const s = window.getComputedStyle(track);
    return parseFloat(s.gap || s.columnGap || '0') || 0;
  }

  function computeItemsPerView() {
    const first = track.children[0];
    if (!first) return 1;
    const cardW = first.getBoundingClientRect().width;
    const gap = getGap();
    const containerW = sliderWrapper.getBoundingClientRect().width;
    return Math.max(1, Math.floor((containerW + gap) / (cardW + gap)));
  }

  function apply() {
    const first = track.children[0];
    if (!first) return;
    const cardW = first.getBoundingClientRect().width;
    const gap = getGap();

    // effective active index within original list
    const effective = ((slideIndex % originalCount) + originalCount) % originalCount;

    // update active state only on original set
    Array.from(track.children).forEach(el => el.classList.remove('active'));
    const activeEl = track.children[effective];
    if (activeEl) {
      activeEl.classList.add('active');
      const src = activeEl.getAttribute('data-src');
      const name = activeEl.getAttribute('data-name');
      const caption = activeEl.getAttribute('data-caption') || '';
      if (src && name) changeMainImage(src, name, caption, activeEl);
    }

    track.style.transform = `translateX(${-slideIndex * (cardW + gap)}px)`;
  }

  function start() {
    stop();
    intervalId = setInterval(() => {
      slideIndex += 1;
      apply();
    }, 3000);
  }

  function stop() {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  // click syncs and restarts
  track.addEventListener('click', (e) => {
    const item = e.target.closest('.thumbnail-item');
    if (!item) return;
    // normalize to original range
    let idx = Array.from(track.children).indexOf(item);
    if (idx >= 0) {
      if (idx >= originalCount) idx = idx - originalCount;
      slideIndex = idx;
      apply();
      start();
    }
  });

  // pause on hover
  sliderWrapper.addEventListener('mouseenter', stop);
  sliderWrapper.addEventListener('mouseleave', start);

  function onResize(){
    itemsPerView = computeItemsPerView();
    apply();
  }
  window.addEventListener('resize', onResize);

  // init
  itemsPerView = computeItemsPerView();
  const initial = Array.from(track.children).slice(0, originalCount).findIndex(el => el.classList.contains('active'));
  slideIndex = initial >= 0 ? initial : 0;
  apply();
  start();

  // Seamless loop reset when we reach the clones' boundary
  track.addEventListener('transitionend', () => {
    if (slideIndex >= originalCount) {
      const first = track.children[0];
      if (!first) return;
      const cardW = first.getBoundingClientRect().width;
      const gap = getGap();
      // jump back to start without visual transition
      track.style.transition = 'none';
      slideIndex = slideIndex % originalCount;
      track.style.transform = `translateX(${-slideIndex * (cardW + gap)}px)`;
      // force reflow
      void track.offsetWidth;
      track.style.transition = '';
    }
  });
})();