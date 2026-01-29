const { faker } = require('@faker-js/faker');

class TestData {
  static generateUser() {
    return {
      name: faker.person.fullName(),
      username: faker.internet.userName(),
      email: faker.internet.email(),
      phone: faker.phone.number(),
      website: faker.internet.url(),
      address: {
        street: faker.location.streetAddress(),
        suite: faker.location.secondaryAddress(),
        city: faker.location.city(),
        zipcode: faker.location.zipCode(),
        geo: {
          lat: faker.location.latitude(),
          lng: faker.location.longitude(),
        },
      },
      company: {
        name: faker.company.name(),
        catchPhrase: faker.company.catchPhrase(),
        bs: faker.company.buzzPhrase(),
      },
    };
  }

  static generatePost(userId = null) {
    return {
      title: faker.lorem.sentence(),
      body: faker.lorem.paragraphs(3),
      userId: userId || faker.number.int({ min: 1, max: 10 }),
    };
  }

  static generateComment(postId = null) {
    return {
      name: faker.person.fullName(),
      email: faker.internet.email(),
      body: faker.lorem.paragraph(),
      postId: postId || faker.number.int({ min: 1, max: 100 }),
    };
  }

  static generateAlbum(userId = null) {
    return {
      title: faker.lorem.sentence(),
      userId: userId || faker.number.int({ min: 1, max: 10 }),
    };
  }

  static generatePhoto(albumId = null) {
    return {
      title: faker.lorem.sentence(),
      url: faker.image.url(),
      thumbnailUrl: faker.image.url(),
      albumId: albumId || faker.number.int({ min: 1, max: 100 }),
    };
  }

  static generateTodo(userId = null) {
    return {
      title: faker.lorem.sentence(),
      completed: faker.datatype.boolean(),
      userId: userId || faker.number.int({ min: 1, max: 10 }),
    };
  }

  static randomString(length = 10) {
    return faker.string.alphanumeric(length);
  }

  static randomNumber(min = 1, max = 100) {
    return faker.number.int({ min, max });
  }

  static randomEmail() {
    return faker.internet.email();
  }

  static randomUUID() {
    return faker.string.uuid();
  }
}

module.exports = TestData;
