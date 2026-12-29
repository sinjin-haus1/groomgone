import { gql } from '@apollo/client';

export const GET_GROOMER = gql`
  query GetGroomer($id: String!) {
    groomer(id: $id) {
      id
      email
      name
      businessName
      plan
      transformations {
        id
        beforeImageUrl
        afterImageUrl
        videoUrl
        status
        viewCount
        createdAt
        template
        hookText
      }
    }
  }
`;

export const GET_TRANSFORMATIONS = gql`
  query GetTransformations($groomerId: String!) {
    transformations(groomerId: $groomerId) {
      id
      beforeImageUrl
      afterImageUrl
      videoUrl
      status
      viewCount
      createdAt
      template
      hookText
    }
  }
`;

export const GET_VIDEO = gql`
  query GetVideo($id: String!) {
    transformation(id: $id) {
      id
      beforeImageUrl
      afterImageUrl
      videoUrl
      status
      viewCount
      createdAt
      template
      hookText
      hashtags
    }
  }
`;

export const CREATE_TRANSFORMATION = gql`
  mutation CreateTransformation($input: CreateTransformationInput!) {
    createTransformation(input: $input) {
      id
      beforeImageUrl
      afterImageUrl
      status
      template
      hookText
      createdAt
    }
  }
`;

export const UPDATE_TRANSFORMATION = gql`
  mutation UpdateTransformation($id: String!, $input: UpdateTransformationInput!) {
    updateTransformation(id: $id, input: $input) {
      id
      videoUrl
      status
      hookText
      hashtags
    }
  }
`;

export const GENERATE_VIDEO = gql`
  mutation GenerateVideo($id: String!) {
    generateVideo(id: $id) {
      id
      videoUrl
      status
      hookText
      hashtags
    }
  }
`;
