/**
 * Streak Share Text Generator
 * Generates shareable text for streak sharing via Share API
 */

export interface StreakShareData {
    streak: number;
    totalDays: number;
}

/**
 * Generate shareable text for streak
 */
export const generateStreakShareText = (data: StreakShareData): string => {
    const { streak, totalDays } = data;

    let message = '';

    if (streak === 0) {
        message = `🌙 Ramazan Companion ile oruç takibi yapıyorum!`;
    } else if (streak === 1) {
        message = `🔥 1 günlük oruç serisi başlattım!`;
    } else if (streak < 7) {
        message = `🔥 ${streak} gün üst üste oruç tuttum!`;
    } else if (streak < 15) {
        message = `🔥 ${streak} günlük oruç serisi! Bir haftayı geçtim! 💪`;
    } else if (streak < 30) {
        message = `🔥 ${streak} günlük seri! Ramazan'ın yarısından fazlası tamamlandı! ✨`;
    } else {
        message = `🎉 Tüm Ramazan boyunca ${streak} gün oruç tuttum! Maşallah! 🌙`;
    }

    message += `\n\nToplam: ${totalDays} gün`;
    message += `\n\n#Ramazan #Oruç #RamazanCompanion`;

    return message;
};

/**
 * Get emoji based on streak
 */
export const getStreakEmoji = (streak: number): string => {
    if (streak === 0) return '🌙';
    if (streak < 3) return '🔥';
    if (streak < 7) return '💪';
    if (streak < 15) return '⭐';
    if (streak < 30) return '🏆';
    return '👑';
};
