import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background))',
					foreground: 'hsl(var(--sidebar-foreground))',
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
				brand: {
					primary: '#ffce03',      // الأصفر الأساسي
					secondary: '#ffffff',     // الأبيض
					'primary-dark': '#e6b903', // الأصفر الداكن
					'primary-light': '#ffe066', // الأصفر الفاتح
					'secondary-light': '#f8f9fa', // الأبيض الفاتح جداً
					'yellow-50': '#fffbeb',
					'yellow-100': '#fef3c7',
					'yellow-200': '#fde68a',
					'yellow-300': '#fcd34d',
					'yellow-400': '#fbbf24',
					'yellow-500': '#ffce03',
					'yellow-600': '#e6b903',
					'yellow-700': '#b8860b',
					'yellow-800': '#92690a',
					'yellow-900': '#78520a'
				},
				amazon: {
					50: '#fffbeb',
					100: '#fef3c7',
					200: '#fde68a',
					300: '#fcd34d',
					400: '#fbbf24',
					500: '#ffce03',
					600: '#e6b903',
					700: '#b8860b',
					800: '#92690a',
					900: '#78520a'
				},
				success: {
					50: '#f0fdf4',
					100: '#dcfce7',
					200: '#bbf7d0',
					300: '#86efac',
					400: '#4ade80',
					500: '#22c55e',
					600: '#16a34a',
					700: '#15803d',
					800: '#166534',
					900: '#14532d'
				}
			},
			fontFamily: {
				'arabic': ['Noto Sans Arabic', 'Segoe UI', 'Tahoma', 'Geneva', 'Verdana', 'sans-serif'],
				'english': ['Inter', 'Segoe UI', 'Tahoma', 'Geneva', 'Verdana', 'sans-serif'],
				'sans': ['Inter', 'Noto Sans Arabic', 'Segoe UI', 'Tahoma', 'Geneva', 'Verdana', 'sans-serif']
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			// Performance-optimized keyframes
			keyframes: {
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' }
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' }
				},
				'fade-in': {
					'0%': {
						opacity: '0',
						transform: 'translateY(20px)'
					},
					'100%': {
						opacity: '1',
						transform: 'translateY(0)'
					}
				},
				'slide-in-right': {
					'0%': {
						opacity: '0',
						transform: 'translateX(20px)'
					},
					'100%': {
						opacity: '1',
						transform: 'translateX(0)'
					}
				},
				'slide-in-left': {
					'0%': {
						opacity: '0',
						transform: 'translateX(-20px)'
					},
					'100%': {
						opacity: '1',
						transform: 'translateX(0)'
					}
				},
				'float': {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-10px)' }
				},
				'slide-down': {
					'0%': {
						opacity: '0',
						transform: 'translateY(-10px)'
					},
					'100%': {
						opacity: '1',
						transform: 'translateY(0)'
					}
				},
				// New performance-optimized animations
				'fade-in-up': {
					from: {
						opacity: '0',
						transform: 'translateY(30px)'
					},
					to: {
						opacity: '1',
						transform: 'translateY(0)'
					}
				},
				'gradient-move': {
					'0%': { backgroundPosition: '0% 50%' },
					'50%': { backgroundPosition: '100% 50%' },
					'100%': { backgroundPosition: '0% 50%' }
				},
				'gradient-flow': {
					'0%': { backgroundPosition: '0% 50%' },
					'50%': { backgroundPosition: '100% 50%' },
					'100%': { backgroundPosition: '0% 50%' }
				},
				'pulse-soft': {
					'0%, 100%': { opacity: '1' },
					'50%': { opacity: '0.7' }
				},
				'bounce-soft': {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-5px)' }
				},
				// Language-specific animations
				'slide-in-rtl': {
					'0%': {
						opacity: '0',
						transform: 'translateX(30px)'
					},
					'100%': {
						opacity: '1',
						transform: 'translateX(0)'
					}
				},
				'slide-in-ltr': {
					'0%': {
						opacity: '0',
						transform: 'translateX(-30px)'
					},
					'100%': {
						opacity: '1',
						transform: 'translateX(0)'
					}
				}
			},
			// Performance-optimized animations
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'fade-in': 'fade-in 0.6s ease-out',
				'slide-in-right': 'slide-in-right 0.6s ease-out',
				'slide-in-left': 'slide-in-left 0.6s ease-out',
				'float': 'float 3s ease-in-out infinite',
				'slide-down': 'slide-down 0.3s ease-out',
				// New performance-optimized animations
				'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
				'gradient-move': 'gradient-move 10s ease infinite',
				'gradient-flow': 'gradient-flow 15s ease infinite',
				'pulse-soft': 'pulse-soft 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
				'bounce-soft': 'bounce-soft 2s ease-in-out infinite',
				// Language-specific animations
				'slide-in-rtl': 'slide-in-rtl 0.6s ease-out forwards',
				'slide-in-ltr': 'slide-in-ltr 0.6s ease-out forwards'
			},
			// Performance optimizations
			transitionTimingFunction: {
				'fast': 'cubic-bezier(0.4, 0, 0.2, 1)',
				'normal': 'cubic-bezier(0.4, 0, 0.2, 1)',
				'slow': 'cubic-bezier(0.4, 0, 0.2, 1)'
			},
			transitionDuration: {
				'fast': '150ms',
				'normal': '300ms',
				'slow': '500ms'
			},
			// Performance-focused spacing
			spacing: {
				'18': '4.5rem',
				'88': '22rem',
				'128': '32rem',
				// RTL/LTR specific spacing
				'rtl-4': '1rem',
				'ltr-4': '1rem'
			},
			// Performance-focused shadows
			boxShadow: {
				'glow': '0 0 20px rgba(255, 206, 3, 0.3)',
				'glow-lg': '0 0 30px rgba(255, 206, 3, 0.4)',
				'glow-xl': '0 0 40px rgba(255, 206, 3, 0.5)'
			},
			// Language-specific spacing
			spacing: {
				'18': '4.5rem',
				'88': '22rem',
				'128': '32rem',
				// RTL/LTR specific spacing
				'rtl-4': '1rem',
				'ltr-4': '1rem'
			}
		}
	},
	plugins: [
		tailwindcssAnimate,
		// Custom performance plugin
		function({ addUtilities, theme }) {
			const newUtilities = {
				'.will-change-transform': {
					'will-change': 'transform'
				},
				'.will-change-opacity': {
					'will-change': 'opacity'
				},
				'.will-change-scroll': {
					'will-change': 'scroll-position'
				},
				'.backface-hidden': {
					'backface-visibility': 'hidden'
				},
				'.transform-gpu': {
					'transform': 'translateZ(0)'
				},
				// Language-specific utilities
				'.rtl-text': {
					'text-align': 'right',
					'direction': 'rtl'
				},
				'.ltr-text': {
					'text-align': 'left',
					'direction': 'ltr'
				},
				'.rtl-float': {
					'float': 'right'
				},
				'.ltr-float': {
					'float': 'left'
				},
				'.rtl-margin': {
					'margin-right': '0',
					'margin-left': 'auto'
				},
				'.ltr-margin': {
					'margin-left': '0',
					'margin-right': 'auto'
				},
				'.rtl-padding': {
					'padding-right': '1rem',
					'padding-left': '0'
				},
				'.ltr-padding': {
					'padding-left': '1rem',
					'padding-right': '0'
				}
			}
			addUtilities(newUtilities)
		}
	],
	// Performance optimizations
	corePlugins: {
		preflight: true,
		container: true
	},
	// JIT mode optimizations
	mode: 'jit',
	// Reduce bundle size by excluding unused utilities
	safelist: [
		'fade-in-up',
		'slide-in-left',
		'slide-in-right',
		'gradient-move',
		'gradient-flow',
		'pulse-soft',
		'bounce-soft',
		'slide-in-rtl',
		'slide-in-ltr',
		'rtl-text',
		'ltr-text',
		'rtl-float',
		'ltr-float',
		'rtl-margin',
		'ltr-margin',
		'rtl-padding',
		'ltr-padding'
	]
} satisfies Config;
