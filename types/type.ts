export type column = {
  header: string;
  accessor: string;
};

export type Modal = {
  table:
    | "market-urunleri"
    | "urunler"
    | "kategoriler"
    | "markalar"
    | "marketler"
    | "kullanicilar"
    | "adminler"
    | "indirimli-urunler"
    | "profil"
    | "market-bilgileri";
  type: "create" | "update" | "delete";
  data?: any;
  id?: number;
};

export interface Product {
  id: number;
  productName: string;
  productContents: string;
  productGr: number;
  productImage: {
    public_id: string;
    url: string;
  };
  brandId: number;
  categoryId: number;
  Category: {
    id: number;
    categoryName: string;
  };
  Brand: {
    id: number;
    brandName: string;
  };
  createdAt: string;
}

export type ProductFormValues = {
  productImage: File | null;
  productName: string;
  productContents: string;
  categoryId: number;
  categoryName: string | undefined;
  brandId: number;
  brandName: string | undefined;
  productGr: number;
};

export interface ProductMarket {
  id: number;
  productId: number;
  Product: {
    productName: string;
    productGr: number;
    productImage?: {
      url?: string;
      public_id?: string;
    };
  };
  Market: {
    marketName: string;
  };
  marketId: number;
  regularPrice: number;
  discountPrice: number | null;
  discountRate: number | null;
  stockAmount: number;
  startDate: Date | null;
  endDate: Date | null;
}

export type ProductMarketFormValues = {
  productId: number;
  productName: string | undefined;
  productGr: number;
  marketId: number;
  marketName: string;
  regularPrice: number;
  discountPrice: number;
  discountRate: number;
  stockAmount: number;
  startDate: Date | null;
  endDate: Date | null;
};

export type SaleProducts = {
  id: number;
  productImage: string;
  productName: string;
  marketName: string;
  regularPrice: number;
  discountPrice: number;
  discountRate: number;
  stockAmount: number;
  startDate: Date | null;
  endDate: Date | null;
};

export type Admin = {
  id: number;
  name: string;
  surname: string;
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
  profilePic?: {
    url?: string;
    public_id?: string;
  };
  city: string;
  adminRole: "super-admin" | "admin";
};

export type AdminFormValues = {
  name: string;
  surname: string;
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
  profilePic?: File | null;
  city: string;
  adminRole: "super-admin" | "admin";
};

export type Profil = {
  id: number;
  name: string;
  surname: string;
  username: string;
  email: string;
  phoneNumber: string;
  profilPic: string;
  city: string;
  adminRole: "super-admin" | "admin";
};

export type ProfilFormValues = {
  name: string;
  surname: string;
  username: string;
  email: string;
  phoneNumber: string;
  profilePic?: File | null;
  city: string;
  adminRole: "super-admin" | "admin";
};

export type User = {
  id: number;
  name: string;
  surname: string;
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
  city: string;
  profilePic?: {
    url?: string;
    public_id?: string;
  };
};

export type UserFormValues = {
  name: string;
  surname: string;
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
  city: string;
  profilePic?: File | null;
};

export type Market = {
  id: number;
  marketName: string;
  marketImage: {
    url?: string;
    public_id?: string;
  };
  adminId: number; // Admin ID hala kullanılacak, ancak adminName ile gösterilecek
  adminName: string | undefined; // Admin adını ekliyoruz
  marketLocation: string;
  marketPhone: string;
};

export type MarketFormValues = {
  marketName: string;
  marketImage?: File | null;
  adminId: number; // Admin ID formik'e gönderilecek değer
  adminName: string | undefined; // Admin adı formda gösterilecek
  marketLocation: string;
  marketPhone: string;
};

export type Category = {
  id: number;
  categoryName: string;
  categoryImage: {
    url: string;
    public_id: string;
  };
};

export type CategoryFormValues = {
  categoryName: string;
  categoryImage: File | null;
};

export type Brand = {
  id: number;
  brandName: string;
  brandImage: {
    url: string;
    public_id: string;
  };
};

export type BrandFormValues = {
  brandName: string;
  brandImage: File | null;
};

export type LoginType = {
  id: number;
  username: string;
  password: string;
  token?: string;
};

export type UserCart = {
  id: number;
  name: string;
  surname: string;
  email: string;
  items: {
    quantity: number;
    updatedAt: string; // ISO tarih formatında string
    productMarketId: number;
    product_Market: {
      id: number;
      productId: number;
      marketId: number;
      regularPrice: number;
      discountPrice: number;
      discountRate: number;
      stockAmount: number;
      startDate: string;
      endDate: string;
      createdAt: string;
      updatedAt: string;
      Product: {
        id: number;
        productName: string;
        productImage?: {
          url?: string;
          public_id?: string;
        };
      };
      Market: {
        id: number;
        marketName: string;
        marketLocation: string;
      };
    };
  }[];
};

export type FavouriteItem = {
  id: number;
  productName: string;
  productImage: string;
  price: number;
};

export type UserFavourite = {
  id: number;
  name: string;
  surname: string;
  username: string;
  email: string;
  items: {
    updatedAt: string;
    productMarketId: number;
    product_Market: {
      id: number;
      productId: number;
      marketId: number;
      regularPrice: number;
      discountPrice: number;
      discountRate: number;
      stockAmount: number;
      startDate: string;
      endDate: string;
      createdAt: string;
      updatedAt: string;
      Product: {
        id: number;
        productName: string;
        productImage?: {
          url?: string;
          public_id?: string;
        };
      };
      Market: {
        id: number;
        marketName: string;
        marketLocation: string;
      };
    };
  }[];
};

export type PasswordFormValues = {
  oldPassword: string;
  newPassword: string;
  newPasswordAgain: string;
};
