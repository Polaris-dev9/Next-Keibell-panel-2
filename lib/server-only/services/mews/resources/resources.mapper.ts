import {MewsResource, Resource} from './resources.type';

export const mapMewsResource = (resource: MewsResource): Resource => {
  return {
    id: resource.Id,
    name: resource.Name,
    number: resource.Number,
    parentResourceId: resource.ParentResourceId,
    state: resource.State,
    description: resource.Description,
    type: resource.Type,
    createdAt: resource.CreatedUtc,
    updatedAt: resource.UpdatedUtc,
    categoryId: resource.CategoryId,
    tags: resource.Tags,
    data: resource.Data,
  };
};
