/**
 * İmsakiye Data for Ramadan 2026 (1447 Hijri)
 * Ramadan 2026: ~February 18 - March 19, 2026
 * 
 * This file contains offline imsakiye (prayer times) data for major Turkish cities.
 * Times are approximate and should be verified with local religious authorities.
 */

export interface DayTimes {
    date: string;      // YYYY-MM-DD format
    sahur: string;     // HH:mm format (imsak time)
    iftar: string;     // HH:mm format (akşam time)
}

export interface CityData {
    name: string;
    days: DayTimes[];
}

export interface ImsakiyeData {
    [cityId: string]: CityData;
}

// Generate 30 days of Ramadan 2026 starting from Feb 18
const generateDays = (sahurBase: number, iftarBase: number): DayTimes[] => {
    const days: DayTimes[] = [];
    const startDate = new Date(2026, 1, 18); // Feb 18, 2026

    for (let i = 0; i < 30; i++) {
        const date = new Date(startDate);
        date.setDate(startDate.getDate() + i);

        // Sahur gets slightly earlier, iftar gets slightly later as days progress
        const sahurMinutes = sahurBase - Math.floor(i * 0.5);
        const iftarMinutes = iftarBase + Math.floor(i * 1);

        const sahurHour = Math.floor(sahurMinutes / 60);
        const sahurMin = sahurMinutes % 60;
        const iftarHour = Math.floor(iftarMinutes / 60);
        const iftarMin = iftarMinutes % 60;

        days.push({
            date: date.toISOString().split('T')[0],
            sahur: `${sahurHour.toString().padStart(2, '0')}:${sahurMin.toString().padStart(2, '0')}`,
            iftar: `${iftarHour.toString().padStart(2, '0')}:${iftarMin.toString().padStart(2, '0')}`,
        });
    }

    return days;
};

const createCityData = (name: string, sahurBase: number, iftarBase: number): CityData => {
    let cachedDays: DayTimes[] | null = null;
    return {
        name,
        get days() {
            if (!cachedDays) {
                // ⚡ Bolt: Lazy load days array to significantly improve app startup performance.
                // Instead of generating 30 days * 15 cities synchronously on module load,
                // we only generate the days for a specific city when it's first accessed.
                cachedDays = generateDays(sahurBase, iftarBase);
            }
            return cachedDays;
        }
    };
};

export const imsakiyeData: ImsakiyeData = {
    istanbul: createCityData('İstanbul', 6 * 60 + 15, 17 * 60 + 52), // 06:15 sahur, 17:52 iftar start
    ankara: createCityData('Ankara', 6 * 60 + 5, 17 * 60 + 48),
    izmir: createCityData('İzmir', 6 * 60 + 22, 18 * 60 + 0),
    bursa: createCityData('Bursa', 6 * 60 + 17, 17 * 60 + 54),
    antalya: createCityData('Antalya', 6 * 60 + 12, 17 * 60 + 55),
    adana: createCityData('Adana', 5 * 60 + 58, 17 * 60 + 42),
    konya: createCityData('Konya', 6 * 60 + 5, 17 * 60 + 48),
    gaziantep: createCityData('Gaziantep', 5 * 60 + 48, 17 * 60 + 35),
    diyarbakir: createCityData('Diyarbakır', 5 * 60 + 40, 17 * 60 + 28),
    kayseri: createCityData('Kayseri', 5 * 60 + 58, 17 * 60 + 42),
    samsun: createCityData('Samsun', 5 * 60 + 55, 17 * 60 + 38),
    trabzon: createCityData('Trabzon', 5 * 60 + 45, 17 * 60 + 30),
    erzurum: createCityData('Erzurum', 5 * 60 + 35, 17 * 60 + 22),
    eskisehir: createCityData('Eskişehir', 6 * 60 + 10, 17 * 60 + 52),
    mersin: createCityData('Mersin', 6 * 60 + 0, 17 * 60 + 45),
};

// Get list of cities for picker
export const getCityList = (): { id: string; name: string }[] => {
    return Object.entries(imsakiyeData).map(([id, data]) => ({
        id,
        name: data.name,
    })).sort((a, b) => a.name.localeCompare(b.name, 'tr'));
};

// Get city data by id
export const getCityData = (cityId: string): CityData | null => {
    return imsakiyeData[cityId] || null;
};

// Get today's times for a city
export const getTodayTimes = (cityId: string): DayTimes | null => {
    const cityData = getCityData(cityId);
    if (!cityData) return null;

    const today = new Date().toISOString().split('T')[0];
    return cityData.days.find(day => day.date === today) || null;
};

// Check if today is within Ramadan period
export const isRamadanPeriod = (): boolean => {
    const today = new Date();
    const ramadanStart = new Date(2026, 1, 18); // Feb 18, 2026
    const ramadanEnd = new Date(2026, 2, 20);   // Mar 20, 2026

    return today >= ramadanStart && today <= ramadanEnd;
};
