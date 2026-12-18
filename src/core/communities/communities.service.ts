import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateCommunityDto } from './dto/create-community.dto';
import { Community } from './models/community.model';

@Injectable()
export class CommunitiesService {
  // Temporary in-memory storage. This can be replaced with a database
  // repository later without changing the controller.
  private readonly communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (!search?.trim()) {
      return [...this.communities];
    }

    const query = search.trim().toLowerCase();
    return this.communities.filter((community) =>
      community.name.toLowerCase().includes(query),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find((item) => item.id === id);

    if (!community) {
      throw new NotFoundException(`Community with ID "${id}" was not found`);
    }

    return community;
  }

  create(dto: CreateCommunityDto): Community {
    const community: Community = {
      id: randomUUID(),
      name: dto.name.trim(),
      description: dto.description.trim(),
      type: dto.type.trim(),
      createdAt: new Date(),
    };

    this.communities.push(community);
    return community;
  }
}
