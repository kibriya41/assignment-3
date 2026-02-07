function calculateDiscount(currentPrice, discount) {
    // ইনপুট সংখ্যা কি না এবং ডিসকাউন্ট সীমা (০-১০০) ঠিক আছে কি না তা যাচাই
    if (typeof currentPrice !== 'number' || typeof discount !== 'number' || discount < 0 || discount > 100) {
        return "Invalid";
    }

    // নতুন দাম হিসাব করা
    const discountAmount = (currentPrice * discount) / 100;
    const finalPrice = currentPrice - discountAmount;

    // দশমিকের পর ৩ ঘর পর্যন্ত রাখা এবং স্ট্রিং হিসেবে রিটার্ন করা
    return finalPrice.toFixed(3);
}

// ব্যবহারের উদাহরণ:
console.log(calculateDiscount(1000, 20)); // আউটপুট: "800.000"
console.log(calculateDiscount(500, 15.5)); // আউটপুট: "422.500"
console.log(calculateDiscount(100, -5));   // আউটপুট: "Invalid"
console.log(calculateDiscount("200", 10)); // আউটপুট: "Invalid"
