export class CommonUtils {

  // Generate a unique username
  // Generate a truly unique username using UUID
  static generateUniqueUsername(): string {
    const prefix = "user";
    const uuid = crypto.randomUUID().replace(/-/g, "").slice(0, 10);
    return `${prefix}${uuid}`;
  }

  // Generate random email
  static generateEmail(): string {
    const prefix = "user";
    const random = Math.floor(Math.random() * 1000000);
    return `${prefix}${random}@mail.com`;
  }

  // Generate random phone number
  static generatePhone(): string {
    return "9" + Math.floor(100000000 + Math.random() * 900000000).toString();
  }

  // Generate random string of specific length
  static generateString(length: number = 8): string {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }
}
