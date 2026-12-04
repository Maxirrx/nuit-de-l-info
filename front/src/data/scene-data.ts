export interface SceneSprite {
  readonly src: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export interface SceneItem {
  readonly id: string;
  readonly label: string;
  readonly symbol: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly sprites: readonly SceneSprite[];
}

export interface RoomScene {
  readonly id: string;
  readonly name: string;
  readonly title: string;
  readonly subtitle: string;
  readonly background: string;
  readonly width: number;
  readonly height: number;
  readonly items: readonly SceneItem[];
}

const sprite = (src: string, width: number, height = width, x = 0, y = 0): SceneSprite => ({
  src: 'data/' + src,
  width,
  height,
  x,
  y,
});

export const CHAMBER_SCENE: RoomScene = {
  id: 'chamber',
  name: 'La chambre',
  title: 'La chambre des idées',
  subtitle: 'Le libre se cache dans les objets du quotidien.',
  background: 'asset/chamber-background.png',
  width: 1200,
  height: 675,
  items: [
    {
      id: 'go',
      label: 'La peluche Go',
      symbol: 'Go',
      x: 862,
      y: 361,
      width: 50,
      height: 50,
      sprites: [sprite('go.png', 50)],
    },
    {
      id: 'rust',
      label: 'Les crabes Rust',
      symbol: 'Rs',
      x: 858,
      y: 160,
      width: 110,
      height: 122,
      sprites: [
        sprite('pixil-frame-0(1).png', 32, 32, 40, 43),
        sprite('pixil-frame-0(3).png', 25, 25, 27, 8),
        sprite('pixil-frame-0(3).png', 25, 25, 5, 43),
        sprite('pixil-frame-0(3).png', 25, 25, 72, 22),
        sprite('pixil-frame-0(3).png', 25, 25, 80, 75),
        sprite('pixil-frame-0(3).png', 25, 25, 17, 91),
      ],
    },
    {
      id: 'libre',
      label: 'Le cœur du libre',
      symbol: '♥',
      x: 559,
      y: 245,
      width: 100,
      height: 100,
      sprites: [sprite('pixil-frame-0(4).png', 100)],
    },
    {
      id: 'java',
      label: 'L’affiche Java',
      symbol: 'J',
      x: 758,
      y: 284,
      width: 61,
      height: 80,
      sprites: [],
    },
    {
      id: 'linux',
      label: 'L’ordinateur',
      symbol: '⌘',
      x: 184,
      y: 288,
      width: 262,
      height: 94,
      sprites: [],
    },
    {
      id: 'video',
      label: 'Le téléphone et ses vidéos',
      symbol: '▶',
      x: 649,
      y: 402,
      width: 62,
      height: 32,
      sprites: [sprite('pixil-frame-0(5).png', 20, 20, 20, 2)],
    },
    {
      id: 'train',
      label: 'Le petit train',
      symbol: '↔',
      x: 445,
      y: 619,
      width: 156,
      height: 42,
      sprites: [],
    },
    {
      id: 'lune',
      label: 'La lune à la fenêtre',
      symbol: '☾',
      x: 266,
      y: -9,
      width: 100,
      height: 100,
      sprites: [sprite('pixil-frame-0(2).png', 100)],
    },
  ],
};

export const SPACE_SCENE: RoomScene = {
  id: 'space',
  name: 'L’observatoire',
  title: 'La tête dans les étoiles',
  subtitle: 'Prendre du recul. Garder la curiosité.',
  background: 'asset/space-background.png',
  width: 1200,
  height: 651,
  items: [
    {
      id: 'lune',
      label: 'La lune et Stellarium',
      symbol: '☾',
      x: 979,
      y: 8,
      width: 200,
      height: 200,
      sprites: [sprite('pixil-frame-0(2).png', 200)],
    },
    {
      id: 'libre',
      label: 'Le satellite et le partage des connaissances',
      symbol: '✦',
      x: 306,
      y: 94,
      width: 208,
      height: 104,
      sprites: [],
    },
    {
      id: 'rust',
      label: 'La constellation des crabes',
      symbol: 'Rs',
      x: 628,
      y: 344,
      width: 160,
      height: 155,
      sprites: [],
    },
  ],
};

export const COMPUTER_SCENE: RoomScene = {
  id: 'computer',
  name: 'Le bureau',
  title: 'Une autre fenêtre s’ouvre',
  subtitle: 'Derrière les icônes, des choix à découvrir.',
  background: 'asset/computer-background.png',
  width: 1200,
  height: 675,
  items: [
    {
      id: 'linux',
      label: 'L’ordinateur : découvrir Linux',
      symbol: '⌘',
      x: 15,
      y: 15,
      width: 74,
      height: 70,
      sprites: [],
    },
    {
      id: 'video',
      label: 'Les vidéos : découvrir PeerTube',
      symbol: '▶',
      x: 8,
      y: 338,
      width: 90,
      height: 90,
      sprites: [sprite('pixil-frame-0(5).png', 90)],
    },
    {
      id: 'rust',
      label: 'Le crabe Rust du bureau',
      symbol: 'Rs',
      x: 1052,
      y: 509,
      width: 135,
      height: 135,
      sprites: [sprite('pixil-frame-0(1).png', 135)],
    },
  ],
};

export const ROOM_SCENES = [CHAMBER_SCENE, SPACE_SCENE, COMPUTER_SCENE] as const;
