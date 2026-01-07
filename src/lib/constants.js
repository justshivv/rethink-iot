
export const CLIENT_AVATARS = [1, 2, 3, 4].map((i) => ({
    id: i,
    image: `https://i.pravatar.cc/100?img=${i + 10}`,
    alt: `client-${i}`
}));

export const COMPANY_LOGOS = ['NASA', 'TicTac', 'BlueSeal', 'Budget', 'Agio'];

export const ABOUT_VALUES = ['Vision', 'Mission', 'Values'].map((item) => ({
    title: item,
    description: "We aim to make IoT accessible to everyone through smart design and robust engineering."
}));
