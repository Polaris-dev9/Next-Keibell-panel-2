export type MewsResourcesRequestBody = {
  ClientToken: string;
  AccessToken: string;
  Client: string;
  ResourceIds?: string[];
  Names?: string[];
  Numbers?: string[];
  States?: ResourceState[];
  Extent?: {
    Resources: boolean;
    ResourceCategories: boolean;
    ResourceCategoryAssignments: boolean;
    ResourceFeatures: boolean;
    ResourceBlocks: boolean;
  };
};

export enum ResourceState {
  Dirty = 'Dirty',
  Clean = 'Clean',
  Inspected = 'Inspected',
  OutOfService = 'OutOfService',
  OutOfOrder = 'OutOfOrder',
}

export enum ResourceDiscriminator {
  Space = 'Space',
  Object = 'Object',
  Person = 'Person',
}

export type SpaceResourceData = {
  Discriminator: ResourceDiscriminator.Space;
  Value: {
    FloorNumber: string;
    LocationNotes?: string;
  };
};

export type ObjectResourceData = {
  Discriminator: ResourceDiscriminator.Object;
  Value: Record<string, any>;
};

export type PersonResourceData = {
  Discriminator: ResourceDiscriminator.Person;
  Value: Record<string, any>;
};

export type ResourceData =
  | SpaceResourceData
  | ObjectResourceData
  | PersonResourceData;

export type MewsResource = {
  Id: string;
  Name: string;
  Number: string;
  ParentResourceId: string | null;
  State: ResourceState;
  Description: string | null;
  Data: ResourceData;
  CreatedUtc: string;
  UpdatedUtc: string;
  CategoryId: string;
  Tags: string[];
};

export type MewsResourcesResponse = {
  Resources: MewsResource[];
  Cursor: string;
};

export type Resource = {
  id: string;
  name: string;
  number: string;
  parentResourceId: string | null;
  state: ResourceState;
  description: string | null;
  type: string;
  createdAt: string;
  updatedAt: string;
  categoryId: string;
  tags: string[];
  data: Record<string, any>;
};
