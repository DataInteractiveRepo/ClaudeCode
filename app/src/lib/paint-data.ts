export interface PaintColour {
  id: string
  brand: 'dulux' | 'taubmans' | 'resene' | 'haymes' | 'farrow_ball'
  brandLabel: string
  name: string
  code: string
  hex: string
  lrv: number
  undertone: 'warm' | 'cool' | 'neutral'
  family: string
}

export const PAINT_COLOURS: PaintColour[] = [
  // Dulux
  { id: 'd1', brand: 'dulux', brandLabel: 'Dulux', name: 'Lexicon Quarter', code: 'W14D2', hex: '#F2EDE4', lrv: 82, undertone: 'warm', family: 'white' },
  { id: 'd2', brand: 'dulux', brandLabel: 'Dulux', name: 'Antique White USA', code: 'W14A1', hex: '#EDE3D3', lrv: 74, undertone: 'warm', family: 'white' },
  { id: 'd3', brand: 'dulux', brandLabel: 'Dulux', name: 'Hog Bristle Quarter', code: 'N52', hex: '#DDD5C8', lrv: 66, undertone: 'warm', family: 'grey' },
  { id: 'd4', brand: 'dulux', brandLabel: 'Dulux', name: 'Tranquil Retreat', code: 'B63F7', hex: '#C8D4D6', lrv: 62, undertone: 'cool', family: 'blue' },
  { id: 'd5', brand: 'dulux', brandLabel: 'Dulux', name: 'Woodland Grey', code: 'N54D4', hex: '#7B8B8C', lrv: 28, undertone: 'cool', family: 'grey' },
  { id: 'd6', brand: 'dulux', brandLabel: 'Dulux', name: 'Natural White', code: 'W14A2', hex: '#F0EAE0', lrv: 80, undertone: 'warm', family: 'white' },
  { id: 'd7', brand: 'dulux', brandLabel: 'Dulux', name: 'Worn Khaki', code: 'G40Y51B', hex: '#C4B99A', lrv: 50, undertone: 'warm', family: 'beige' },
  { id: 'd8', brand: 'dulux', brandLabel: 'Dulux', name: 'Dark Knight', code: 'N54D8', hex: '#3A3D3E', lrv: 5, undertone: 'cool', family: 'black' },

  // Taubmans
  { id: 't1', brand: 'taubmans', brandLabel: 'Taubmans', name: 'White on White', code: 'T12-1', hex: '#F6F3EE', lrv: 88, undertone: 'neutral', family: 'white' },
  { id: 't2', brand: 'taubmans', brandLabel: 'Taubmans', name: 'Sandy Shores', code: 'T17-4', hex: '#DDD0B3', lrv: 64, undertone: 'warm', family: 'beige' },
  { id: 't3', brand: 'taubmans', brandLabel: 'Taubmans', name: 'Morning Sky', code: 'T45-2', hex: '#C8D8E8', lrv: 68, undertone: 'cool', family: 'blue' },
  { id: 't4', brand: 'taubmans', brandLabel: 'Taubmans', name: 'Deep Forest', code: 'T62-7', hex: '#3A5C3D', lrv: 10, undertone: 'cool', family: 'green' },
  { id: 't5', brand: 'taubmans', brandLabel: 'Taubmans', name: 'Warm Stone', code: 'T24-4', hex: '#C9BBA7', lrv: 54, undertone: 'warm', family: 'beige' },

  // Resene
  { id: 'r1', brand: 'resene', brandLabel: 'Resene', name: 'Alabaster', code: 'RE-ALA', hex: '#F5F0E8', lrv: 85, undertone: 'warm', family: 'white' },
  { id: 'r2', brand: 'resene', brandLabel: 'Resene', name: 'Merino', code: 'RE-MER', hex: '#E8DFD0', lrv: 74, undertone: 'warm', family: 'beige' },
  { id: 'r3', brand: 'resene', brandLabel: 'Resene', name: 'Surrender', code: 'RE-SUR', hex: '#B4C4C0', lrv: 52, undertone: 'cool', family: 'green' },
  { id: 'r4', brand: 'resene', brandLabel: 'Resene', name: 'Half Sea Fog', code: 'RE-HSF', hex: '#D8DDD8', lrv: 70, undertone: 'cool', family: 'grey' },
  { id: 'r5', brand: 'resene', brandLabel: 'Resene', name: 'Thorndon Cream', code: 'RE-TRC', hex: '#E8D9A8', lrv: 69, undertone: 'warm', family: 'yellow' },
  { id: 'r6', brand: 'resene', brandLabel: 'Resene', name: 'Midnight Express', code: 'RE-MEX', hex: '#1A2035', lrv: 3, undertone: 'cool', family: 'blue' },

  // Haymes
  { id: 'h1', brand: 'haymes', brandLabel: 'Haymes', name: 'Pure White', code: 'HW01', hex: '#F8F5F0', lrv: 90, undertone: 'neutral', family: 'white' },
  { id: 'h2', brand: 'haymes', brandLabel: 'Haymes', name: 'Warm Breeze', code: 'HN24', hex: '#E0D5C0', lrv: 68, undertone: 'warm', family: 'beige' },
  { id: 'h3', brand: 'haymes', brandLabel: 'Haymes', name: 'Coastal Fog', code: 'HB12', hex: '#B8C8C8', lrv: 54, undertone: 'cool', family: 'blue' },
  { id: 'h4', brand: 'haymes', brandLabel: 'Haymes', name: 'Iron Stone', code: 'HG45', hex: '#5C5F5A', lrv: 14, undertone: 'cool', family: 'grey' },

  // Farrow & Ball
  { id: 'f1', brand: 'farrow_ball', brandLabel: 'Farrow & Ball', name: 'Wimborne White', code: 'FB-239', hex: '#F4EFE0', lrv: 80, undertone: 'warm', family: 'white' },
  { id: 'f2', brand: 'farrow_ball', brandLabel: 'Farrow & Ball', name: 'Elephant\'s Breath', code: 'FB-229', hex: '#C4BDB0', lrv: 55, undertone: 'warm', family: 'grey' },
  { id: 'f3', brand: 'farrow_ball', brandLabel: 'Farrow & Ball', name: 'Mole\'s Breath', code: 'FB-276', hex: '#857F77', lrv: 26, undertone: 'warm', family: 'grey' },
  { id: 'f4', brand: 'farrow_ball', brandLabel: 'Farrow & Ball', name: 'Hague Blue', code: 'FB-30', hex: '#2A4251', lrv: 7, undertone: 'cool', family: 'blue' },
  { id: 'f5', brand: 'farrow_ball', brandLabel: 'Farrow & Ball', name: 'Sage', code: 'FB-80', hex: '#8E9B7E', lrv: 32, undertone: 'cool', family: 'green' },
  { id: 'f6', brand: 'farrow_ball', brandLabel: 'Farrow & Ball', name: 'Pitch Black', code: 'FB-256', hex: '#28282A', lrv: 2, undertone: 'neutral', family: 'black' },
  { id: 'f7', brand: 'farrow_ball', brandLabel: 'Farrow & Ball', name: 'Nancy\'s Blushes', code: 'FB-278', hex: '#E8C4B8', lrv: 54, undertone: 'warm', family: 'pink' },
  { id: 'f8', brand: 'farrow_ball', brandLabel: 'Farrow & Ball', name: 'Arsenic', code: 'FB-214', hex: '#718070', lrv: 20, undertone: 'cool', family: 'green' },
]

export const CURATED_PALETTES = [
  {
    id: 'coastal-haven',
    name: 'Coastal Haven',
    description: 'Soft blues and sandy neutrals for a relaxed coastal feel',
    colours: ['t3', 'd1', 'd3', 'h1'],
  },
  {
    id: 'warm-sanctuary',
    name: 'Warm Sanctuary',
    description: 'Rich earthy tones that create a cocooning, inviting atmosphere',
    colours: ['f2', 'd7', 'f3', 'd2'],
  },
  {
    id: 'nordic-calm',
    name: 'Nordic Calm',
    description: 'Clean whites and muted greys inspired by Scandinavian design',
    colours: ['h1', 'r4', 'd3', 'd8'],
  },
  {
    id: 'botanical-retreat',
    name: 'Botanical Retreat',
    description: 'Deep greens and warm neutrals bringing the outside in',
    colours: ['f5', 'r1', 'f8', 't4'],
  },
  {
    id: 'moody-luxe',
    name: 'Moody Luxe',
    description: 'Dark, dramatic hues for a sophisticated and bold statement',
    colours: ['f4', 'f6', 'r6', 'f2'],
  },
]

export const BRANDS = [
  { id: 'dulux', label: 'Dulux', country: 'AU/NZ/UK' },
  { id: 'taubmans', label: 'Taubmans', country: 'AU' },
  { id: 'resene', label: 'Resene', country: 'AU/NZ' },
  { id: 'haymes', label: 'Haymes', country: 'AU' },
  { id: 'farrow_ball', label: 'Farrow & Ball', country: 'Global' },
] as const
