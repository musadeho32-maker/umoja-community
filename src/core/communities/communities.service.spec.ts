import { NotFoundException } from '@nestjs/common';
import { CommunitiesService } from './communities.service';

describe('CommunitiesService', () => {
  let service: CommunitiesService;

  beforeEach(() => {
    service = new CommunitiesService();
  });

  it('creates and returns a community', () => {
    const community = service.create({
      name: 'Kakuma Youth',
      description: 'A community for young people',
      type: 'Youth',
    });

    expect(community.id).toBeDefined();
    expect(community.name).toBe('Kakuma Youth');
    expect(community.createdAt).toBeInstanceOf(Date);
  });

  it('returns all communities', () => {
    service.create({ name: 'Kakuma Youth', description: 'Youth group', type: 'Youth' });
    service.create({ name: 'Reading Club', description: 'Readers group', type: 'Education' });

    expect(service.findAll()).toHaveLength(2);
  });

  it('filters communities by name without case sensitivity', () => {
    service.create({ name: 'Kakuma Youth', description: 'Youth group', type: 'Youth' });
    service.create({ name: 'Reading Club', description: 'Readers group', type: 'Education' });

    expect(service.findAll('kakuma')).toHaveLength(1);
    expect(service.findAll('KAKUMA')[0].name).toBe('Kakuma Youth');
  });

  it('returns a community by ID', () => {
    const created = service.create({
      name: 'Kakuma Youth',
      description: 'Youth group',
      type: 'Youth',
    });

    expect(service.findOne(created.id)).toEqual(created);
  });

  it('throws NotFoundException for an unknown ID', () => {
    expect(() => service.findOne('missing-id')).toThrow(NotFoundException);
  });
});
