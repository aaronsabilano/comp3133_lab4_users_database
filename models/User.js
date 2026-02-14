const mongoose = require("mongoose");

// Regex rules
const CITY_REGEX = /^[A-Za-z ]+$/;
const ZIP_REGEX = /^\d{5}-\d{4}$/;
const PHONE_REGEX = /^\d-\d{3}-\d{3}-\d{4}$/;
const WEBSITE_REGEX = /^https?:\/\/.+/i;

const geoSchema = new mongoose.Schema({
  lat: {
    type: String,
    required: [true, "Geo latitude is required"]
  },
  lng: {
    type: String,
    required: [true, "Geo longitude is required"]
  }
}, { _id: false });

const addressSchema = new mongoose.Schema({
  street: {
    type: String,
    required: [true, "Street is required"]
  },
  suite: {
    type: String,
    required: [true, "Suite is required"]
  },
  city: {
    type: String,
    required: [true, "City is required"],
    validate: {
      validator: (v) => CITY_REGEX.test(v),
      message: "City must contain only letters and spaces"
    }
  },
  zipcode: {
    type: String,
    required: [true, "Zipcode is required"],
    validate: {
      validator: (v) => ZIP_REGEX.test(v),
      message: "Zipcode must be in DDDDD-DDDD format"
    }
  },
  geo: {
    type: geoSchema,
    required: true
  }
}, { _id: false });

const companySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Company name is required"]
  },
  catchPhrase: {
    type: String,
    required: [true, "Company catchPhrase is required"]
  },
  bs: {
    type: String,
    required: [true, "Company bs is required"]
  }
}, { _id: false });

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"]
  },
  username: {
    type: String,
    required: [true, "Username is required"],
    minlength: [4, "Username must be at least 4 characters"],
    maxlength: [100, "Username must be at most 100 characters"]
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    match: [/^\S+@\S+\.\S+$/, "Email must be valid"]
  },
  address: {
    type: addressSchema,
    required: true
  },
  phone: {
    type: String,
    required: [true, "Phone is required"],
    validate: {
      validator: (v) => PHONE_REGEX.test(v),
      message: "Phone must be in D-DDD-DDD-DDDD format"
    }
  },
  website: {
    type: String,
    required: [true, "Website is required"],
    validate: {
      validator: (v) => WEBSITE_REGEX.test(v),
      message: "Website must start with http:// or https://"
    }
  },
  company: {
    type: companySchema,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
