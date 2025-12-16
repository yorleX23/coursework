const { gql } = require("apollo-server-express");

module.exports = gql`
  #  Типи 
  type Movie {
    id: Int!
    title: String
    overview: String
    release_date: String
    vote_average: Float
    ratings: [Rating!]!
  }

  type Rating {
    user_id: Int!
    movie_id: Int!
    rating: Float!
    timestamp: String
  }

  # Тип для topMovies
  type TopMovie {
    movie_id: Int!
    avg_rating: Float!
    count: Int!
  }

  #  Запити (Query) 
  type Query {
    # Фільми
    movies(limit: Int): [Movie!]!
    movie(id: Int!): Movie

    # Рейтинги
    ratings(limit: Int): [Rating!]!
    ratingsByMovie(movie_id: Int!): [Rating!]!
    ratingsByUser(user_id: Int!): [Rating!]!

    # Топ фільми
    topMovies(limit: Int): [TopMovie!]!

    # Назва фільмів
    moviesTitles(limit:Int): [String!]!

    # Один фільм + всі його рейтинги
    movieWithRatings(id: Int!): Movie
  }



  #  Мутації 
  type Mutation {
    # Додати рейтинг
    addRating(movie_id: Int!, rating: Float!): Rating!
  }
`;
