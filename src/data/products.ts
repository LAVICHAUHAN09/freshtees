export interface Product {
  id: number
  name: string
  slogan: string
  image: string
  description: string
  shortDescription: string
  price: number
  color: string
  textColor: string
  category: 'funny' | 'motivational' | 'relatable'
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Running on Coffee & Chaos',
    slogan: 'Coffee\n& Chaos',
    image: '/placeholder.png',
    description:
      'Because sleep is for people who have their life together. This tee is a love letter to every chaotic morning, every third cup of coffee, and every deadline survived by sheer willpower and caffeine. Printed on 100% soft ringspun cotton.',
    shortDescription: 'A love letter to caffeine and controlled chaos.',
    price: 27,
    color: '#E84A1F',
    textColor: '#fff7e6',
    category: 'funny',
  },
  {
    id: 2,
    name: 'Professional Overthinker',
    slogan: 'Pro\nOverthinker',
    image: '/placeholder.png',
    description:
      'Available in 47 shades of "what if I said the wrong thing?" Perfect for anyone who has rehearsed a conversation 12 times before making a phone call. Lightweight, breathable, and great for spiraling in style.',
    shortDescription: 'For those who turn every situation into a documentary.',
    price: 29,
    color: '#1B2A4A',
    textColor: '#FFE135',
    category: 'relatable',
  },
  {
    id: 3,
    name: 'Error 404: Motivation Not Found',
    slogan: 'Error 404\nMotivation\nNot Found',
    image: '/placeholder.png',
    description:
      "The system has crashed. The motivation.exe has stopped responding. This shirt speaks the truth that your productivity apps refuse to admit. A technical diagnosis for a very human condition. Debug yourself after you buy it.",
    shortDescription: 'Technical difficulties of the human variety.',
    price: 27,
    color: '#111111',
    textColor: '#00FF94',
    category: 'funny',
  },
  {
    id: 4,
    name: 'I Void Warranties',
    slogan: 'I Void\nWarranties',
    image: '/placeholder.png',
    description:
      "For the tinkerers, the fixers, the people who can't leave well enough alone. Whether you're disassembling electronics or dismantling social norms, this tee celebrates the spirit of hands-on curiosity. Wear it to the next thing you take apart.",
    shortDescription: 'Built for the curious, the reckless, the brilliant.',
    price: 27,
    color: '#2E7D4F',
    textColor: '#F0FFF4',
    category: 'funny',
  },
  {
    id: 5,
    name: 'Will Code for Coffee',
    slogan: 'Will Code\nFor Coffee',
    image: '/placeholder.png',
    description:
      'The universal language of software developers everywhere. Compensation: one large oat milk latte, recurring. This shirt is the honest résumé of every dev who has ever pushed a hotfix at midnight fueled by a cold brew and determination.',
    shortDescription: 'The honest compensation package of every dev.',
    price: 29,
    color: '#5C3317',
    textColor: '#FFF3CD',
    category: 'funny',
  },
  {
    id: 6,
    name: "I'm Fluent in Sarcasm",
    slogan: "Fluent in\nSarcasm",
    image: '/placeholder.png',
    description:
      "Oh, great, another tee. Because you definitely didn't have enough of those. (This one's genuinely excellent though.) Heavy-washed cotton with a vintage-soft finish. Perfect for saying everything you mean by saying the opposite.",
    shortDescription: 'A second language that requires no Duolingo.',
    price: 27,
    color: '#6B3FA0',
    textColor: '#F3E8FF',
    category: 'funny',
  },
  {
    id: 7,
    name: 'Zero Chill Certified',
    slogan: 'Zero Chill\nCertified',
    image: '/placeholder.png',
    description:
      "Clinically certified by no one. Tested by every group project, slow Wi-Fi connection, and person who chews loudly. This shirt is the badge of honor for those who feel things deeply and apologize for absolutely none of it.",
    shortDescription: 'Feelings? Yes. Chill? Absolutely not.',
    price: 29,
    color: '#0099CC',
    textColor: '#E0F7FA',
    category: 'relatable',
  },
  {
    id: 8,
    name: 'Not a Morning Person',
    slogan: 'Not a\nMorning\nPerson',
    image: '/placeholder.png',
    description:
      "Legal disclaimer: the person wearing this tee is not responsible for anything said, done, or communicated before 10am. Approach with coffee. Do not make eye contact. Comfort fit for those who wear pajamas until noon as a lifestyle choice.",
    shortDescription: 'Warning: do not interact before coffee.',
    price: 25,
    color: '#2D2D2D',
    textColor: '#C8B8FF',
    category: 'relatable',
  },
  {
    id: 9,
    name: 'Fueled by Spite',
    slogan: 'Fueled\nby Spite',
    image: '/placeholder.png',
    description:
      "The most honest motivational tee ever made. No inspirational quotes, no sunrise runs, just raw defiant energy that refuses to let anyone be right about you failing. Spite is a renewable resource. Tap in. Wear out.",
    shortDescription: 'The cleanest, most renewable motivation source.',
    price: 27,
    color: '#C0141C',
    textColor: '#FFFFFF',
    category: 'motivational',
  },
  {
    id: 10,
    name: 'Plot Twist: I Won',
    slogan: 'Plot Twist\nI Won',
    image: '/placeholder.png',
    description:
      'Nobody saw it coming. Least of all you. This tee is for every underdog, every person who was underestimated, every comeback that surprised even the person making it. Wear it after. Wear it during. Wear it as a declaration.',
    shortDescription: 'The comeback nobody wrote in the script.',
    price: 32,
    color: '#B8860B',
    textColor: '#FFFFF0',
    category: 'motivational',
  },
  {
    id: 11,
    name: 'Chaos Agent',
    slogan: 'Chaos\nAgent',
    image: '/placeholder.png',
    description:
      "Not affiliated with any agency. Self-employed. Operates on vibes and intuition. This tee is for the person in every group who says 'what if we did it this way instead' and somehow it works. Embrace the beautiful disorder.",
    shortDescription: 'Officially unaffiliated. Naturally disruptive.',
    price: 29,
    color: '#E91E8C',
    textColor: '#FFF0F7',
    category: 'funny',
  },
  {
    id: 12,
    name: 'Born Stubborn, Still Going',
    slogan: 'Born\nStubborn\nStill Going',
    image: '/placeholder.png',
    description:
      'A character flaw so persistent it became a superpower. This tee celebrates the beautifully bullheaded — the ones who kept going long after everyone else had rational reasons to stop. Stubbornness, rebranded as grit.',
    shortDescription: 'A flaw so consistent, it became a feature.',
    price: 29,
    color: '#2D6A4F',
    textColor: '#D8F3DC',
    category: 'motivational',
  },
  {
    id: 13,
    name: 'Unbothered & Winning',
    slogan: 'Unbothered\n& Winning',
    image: '/placeholder.png',
    description:
      'The final form. Beyond caring what anyone thinks, deeply focused on what matters: growth, peace, and this absolutely perfect tee. Wear it while thriving. Wear it while everyone who doubted you watches from a distance.',
    shortDescription: 'Peaceful. Focused. Winning anyway.',
    price: 32,
    color: '#7A9E7E',
    textColor: '#F0FFF4',
    category: 'motivational',
  },
  {
    id: 14,
    name: 'The Comeback Stronger',
    slogan: 'Comeback\nAlways\nStronger',
    image: '/placeholder.png',
    description:
      "Every setback is a narrative device. Every failure is character development. This shirt is for people who understand that the best chapters usually follow the hardest ones. Ultra-soft ringspun cotton. Print that lasts as long as your resolve.",
    shortDescription: 'Chapter 2 always starts here.',
    price: 34,
    color: '#1A2744',
    textColor: '#E8D5B7',
    category: 'motivational',
  },
  {
    id: 15,
    name: 'Here to Break Rules',
    slogan: 'Here to\nBreak\nRules',
    image: '/placeholder.png',
    description:
      "Not the dangerous kind. The boring, unnecessary kind — arbitrary conventions, useless traditions, the 'we've always done it this way' kind. This tee is a permission slip for questioning everything. Sign it. Wear it. Ship it.",
    shortDescription: 'The good kind of rule-breaker.',
    price: 27,
    color: '#FF6B35',
    textColor: '#1A1A1A',
    category: 'motivational',
  },
  {
    id: 16,
    name: 'Nap Champion 2026',
    slogan: 'Nap\nChampion\n2026',
    image: '/placeholder.png',
    description:
      "Defending title holder. Three-peat. Undefeated in horizontal rest events since 2019. This tee celebrates the misunderstood athlete: the nappers, the enthusiastic resters, the people who treat sleep as the competitive sport it truly is.",
    shortDescription: 'Undefeated. Unrested. Unstoppable.',
    price: 25,
    color: '#9B8EC4',
    textColor: '#FFF5FF',
    category: 'relatable',
  },
  {
    id: 17,
    name: 'Adulting: 0/10',
    slogan: 'Adulting\n0/10\nWould Not\nRecommend',
    image: '/placeholder.png',
    description:
      "Honest review. Would not re-purchase. Nobody mentioned the taxes, the mysteriously high utility bills, or the fact that you'd miss nap time once it was gone. Wear this tee and feel validated by every adult who agrees.",
    shortDescription: 'An honest review of growing up.',
    price: 27,
    color: '#3D8FA8',
    textColor: '#E0F7FD',
    category: 'relatable',
  },
  {
    id: 18,
    name: 'Monday Villain Origin',
    slogan: 'Monday\nVillain\nOrigin\nStory',
    image: '/placeholder.png',
    description:
      'Before this tee, you had potential. Before that alarm, you had peace. Monday is not a day, it is a narrative arc — the inciting incident of every week. Wear this and let your coworkers know: the origin story begins now.',
    shortDescription: 'The day that started everything.',
    price: 27,
    color: '#3D3D3D',
    textColor: '#FF6B6B',
    category: 'relatable',
  },
  {
    id: 19,
    name: 'Emotionally Attached to Snacks',
    slogan: 'Emotionally\nAttached\nto Snacks',
    image: '/placeholder.png',
    description:
      'A healthy bond. Therapeutic, even. This tee is for everyone whose snack drawer is a coping mechanism, whose grocery list doubles as a love language, and who will absolutely stop everything for a good crunch. No judgment. Pure solidarity.',
    shortDescription: 'A legitimate emotional support system.',
    price: 25,
    color: '#E8A045',
    textColor: '#3D2000',
    category: 'relatable',
  },
  {
    id: 20,
    name: 'Main Character Energy',
    slogan: 'Main\nCharacter\nEnergy',
    image: '/placeholder.png',
    description:
      "The camera follows you. The soundtrack swells when you walk in. Every mundane task is a montage. This tee is for the lead actors of their own lives — the ones who narrate their commute and find meaning in the smallest scenes.",
    shortDescription: 'The protagonist has arrived.',
    price: 29,
    color: '#D4A843',
    textColor: '#1A1200',
    category: 'motivational',
  },
]

export default products
