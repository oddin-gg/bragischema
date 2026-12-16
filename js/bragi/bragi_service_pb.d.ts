// package: bragi
// file: bragi/bragi_service.proto

import * as jspb from "google-protobuf";
import * as google_protobuf_timestamp_pb from "google-protobuf/google/protobuf/timestamp_pb";
import * as bragi_common_pb from "../bragi/common_pb";
import * as bragi_cs2_pb from "../bragi/cs2_pb";
import * as bragi_dota2_pb from "../bragi/dota2_pb";
import * as bragi_rush_soccer_pb from "../bragi/rush_soccer_pb";
import * as bragi_lol_pb from "../bragi/lol_pb";
import * as bragi_rush_basketball_pb from "../bragi/rush_basketball_pb";
import * as bragi_valorant_pb from "../bragi/valorant_pb";
import * as bragi_rush_cricket_pb from "../bragi/rush_cricket_pb";
import * as bragi_virtual_soccer_pb from "../bragi/virtual_soccer_pb";
import * as bragi_rush_madden_pb from "../bragi/rush_madden_pb";
import * as bragi_rush_hockey_pb from "../bragi/rush_hockey_pb";
import * as bragi_table_tennis_pb from "../bragi/table_tennis_pb";

export class TeamProfileRequest extends jspb.Message {
  getTeamUrn(): string;
  setTeamUrn(value: string): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TeamProfileRequest.AsObject;
  static toObject(includeInstance: boolean, msg: TeamProfileRequest): TeamProfileRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TeamProfileRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TeamProfileRequest;
  static deserializeBinaryFromReader(message: TeamProfileRequest, reader: jspb.BinaryReader): TeamProfileRequest;
}

export namespace TeamProfileRequest {
  export type AsObject = {
    teamUrn: string,
  }
}

export class TeamProfileResponse extends jspb.Message {
  hasTeam(): boolean;
  clearTeam(): void;
  getTeam(): bragi_common_pb.TeamProfile | undefined;
  setTeam(value?: bragi_common_pb.TeamProfile): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TeamProfileResponse.AsObject;
  static toObject(includeInstance: boolean, msg: TeamProfileResponse): TeamProfileResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TeamProfileResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TeamProfileResponse;
  static deserializeBinaryFromReader(message: TeamProfileResponse, reader: jspb.BinaryReader): TeamProfileResponse;
}

export namespace TeamProfileResponse {
  export type AsObject = {
    team?: bragi_common_pb.TeamProfile.AsObject,
  }
}

export class MatchEventsFeedRequest extends jspb.Message {
  clearSportsList(): void;
  getSportsList(): Array<bragi_common_pb.SportMap[keyof bragi_common_pb.SportMap]>;
  setSportsList(value: Array<bragi_common_pb.SportMap[keyof bragi_common_pb.SportMap]>): void;
  addSports(value: bragi_common_pb.SportMap[keyof bragi_common_pb.SportMap], index?: number): bragi_common_pb.SportMap[keyof bragi_common_pb.SportMap];

  clearMatchUrnsList(): void;
  getMatchUrnsList(): Array<string>;
  setMatchUrnsList(value: Array<string>): void;
  addMatchUrns(value: string, index?: number): string;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): MatchEventsFeedRequest.AsObject;
  static toObject(includeInstance: boolean, msg: MatchEventsFeedRequest): MatchEventsFeedRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: MatchEventsFeedRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): MatchEventsFeedRequest;
  static deserializeBinaryFromReader(message: MatchEventsFeedRequest, reader: jspb.BinaryReader): MatchEventsFeedRequest;
}

export namespace MatchEventsFeedRequest {
  export type AsObject = {
    sportsList: Array<bragi_common_pb.SportMap[keyof bragi_common_pb.SportMap]>,
    matchUrnsList: Array<string>,
  }
}

export class MatchEventsFeedMessage extends jspb.Message {
  hasCs2(): boolean;
  clearCs2(): void;
  getCs2(): bragi_cs2_pb.CS2MatchEvents | undefined;
  setCs2(value?: bragi_cs2_pb.CS2MatchEvents): void;

  hasDota2(): boolean;
  clearDota2(): void;
  getDota2(): bragi_dota2_pb.Dota2MatchEvents | undefined;
  setDota2(value?: bragi_dota2_pb.Dota2MatchEvents): void;

  getSourceWatermark(): number;
  setSourceWatermark(value: number): void;

  getPayloadCase(): MatchEventsFeedMessage.PayloadCase;
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): MatchEventsFeedMessage.AsObject;
  static toObject(includeInstance: boolean, msg: MatchEventsFeedMessage): MatchEventsFeedMessage.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: MatchEventsFeedMessage, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): MatchEventsFeedMessage;
  static deserializeBinaryFromReader(message: MatchEventsFeedMessage, reader: jspb.BinaryReader): MatchEventsFeedMessage;
}

export namespace MatchEventsFeedMessage {
  export type AsObject = {
    cs2?: bragi_cs2_pb.CS2MatchEvents.AsObject,
    dota2?: bragi_dota2_pb.Dota2MatchEvents.AsObject,
    sourceWatermark: number,
  }

  export enum PayloadCase {
    PAYLOAD_NOT_SET = 0,
    CS2 = 1,
    DOTA2 = 2,
  }
}

export class MatchTimelineSportsRequest extends jspb.Message {
  getLiveOnly(): boolean;
  setLiveOnly(value: boolean): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): MatchTimelineSportsRequest.AsObject;
  static toObject(includeInstance: boolean, msg: MatchTimelineSportsRequest): MatchTimelineSportsRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: MatchTimelineSportsRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): MatchTimelineSportsRequest;
  static deserializeBinaryFromReader(message: MatchTimelineSportsRequest, reader: jspb.BinaryReader): MatchTimelineSportsRequest;
}

export namespace MatchTimelineSportsRequest {
  export type AsObject = {
    liveOnly: boolean,
  }
}

export class MatchTimelineSportsResponse extends jspb.Message {
  clearSportsList(): void;
  getSportsList(): Array<MatchTimelineSportsResponse.SportMatchCount>;
  setSportsList(value: Array<MatchTimelineSportsResponse.SportMatchCount>): void;
  addSports(value?: MatchTimelineSportsResponse.SportMatchCount, index?: number): MatchTimelineSportsResponse.SportMatchCount;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): MatchTimelineSportsResponse.AsObject;
  static toObject(includeInstance: boolean, msg: MatchTimelineSportsResponse): MatchTimelineSportsResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: MatchTimelineSportsResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): MatchTimelineSportsResponse;
  static deserializeBinaryFromReader(message: MatchTimelineSportsResponse, reader: jspb.BinaryReader): MatchTimelineSportsResponse;
}

export namespace MatchTimelineSportsResponse {
  export type AsObject = {
    sportsList: Array<MatchTimelineSportsResponse.SportMatchCount.AsObject>,
  }

  export class SportMatchCount extends jspb.Message {
    getSport(): bragi_common_pb.SportMap[keyof bragi_common_pb.SportMap];
    setSport(value: bragi_common_pb.SportMap[keyof bragi_common_pb.SportMap]): void;

    getMatchCount(): number;
    setMatchCount(value: number): void;

    clearSubsportsList(): void;
    getSubsportsList(): Array<SubsportMatchCount>;
    setSubsportsList(value: Array<SubsportMatchCount>): void;
    addSubsports(value?: SubsportMatchCount, index?: number): SubsportMatchCount;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): SportMatchCount.AsObject;
    static toObject(includeInstance: boolean, msg: SportMatchCount): SportMatchCount.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: SportMatchCount, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): SportMatchCount;
    static deserializeBinaryFromReader(message: SportMatchCount, reader: jspb.BinaryReader): SportMatchCount;
  }

  export namespace SportMatchCount {
    export type AsObject = {
      sport: bragi_common_pb.SportMap[keyof bragi_common_pb.SportMap],
      matchCount: number,
      subsportsList: Array<SubsportMatchCount.AsObject>,
    }
  }
}

export class SubsportMatchCount extends jspb.Message {
  getSubsport(): bragi_common_pb.SubsportMap[keyof bragi_common_pb.SubsportMap];
  setSubsport(value: bragi_common_pb.SubsportMap[keyof bragi_common_pb.SubsportMap]): void;

  getMatchCount(): number;
  setMatchCount(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): SubsportMatchCount.AsObject;
  static toObject(includeInstance: boolean, msg: SubsportMatchCount): SubsportMatchCount.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: SubsportMatchCount, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): SubsportMatchCount;
  static deserializeBinaryFromReader(message: SubsportMatchCount, reader: jspb.BinaryReader): SubsportMatchCount;
}

export namespace SubsportMatchCount {
  export type AsObject = {
    subsport: bragi_common_pb.SubsportMap[keyof bragi_common_pb.SubsportMap],
    matchCount: number,
  }
}

export class MatchTimelineTournamentsRequest extends jspb.Message {
  getLiveOnly(): boolean;
  setLiveOnly(value: boolean): void;

  getSport(): bragi_common_pb.SportMap[keyof bragi_common_pb.SportMap];
  setSport(value: bragi_common_pb.SportMap[keyof bragi_common_pb.SportMap]): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): MatchTimelineTournamentsRequest.AsObject;
  static toObject(includeInstance: boolean, msg: MatchTimelineTournamentsRequest): MatchTimelineTournamentsRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: MatchTimelineTournamentsRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): MatchTimelineTournamentsRequest;
  static deserializeBinaryFromReader(message: MatchTimelineTournamentsRequest, reader: jspb.BinaryReader): MatchTimelineTournamentsRequest;
}

export namespace MatchTimelineTournamentsRequest {
  export type AsObject = {
    liveOnly: boolean,
    sport: bragi_common_pb.SportMap[keyof bragi_common_pb.SportMap],
  }
}

export class MatchTimelineTournamentsResponse extends jspb.Message {
  clearTournamentsList(): void;
  getTournamentsList(): Array<MatchTimelineTournamentsResponse.TournamentMatchCount>;
  setTournamentsList(value: Array<MatchTimelineTournamentsResponse.TournamentMatchCount>): void;
  addTournaments(value?: MatchTimelineTournamentsResponse.TournamentMatchCount, index?: number): MatchTimelineTournamentsResponse.TournamentMatchCount;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): MatchTimelineTournamentsResponse.AsObject;
  static toObject(includeInstance: boolean, msg: MatchTimelineTournamentsResponse): MatchTimelineTournamentsResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: MatchTimelineTournamentsResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): MatchTimelineTournamentsResponse;
  static deserializeBinaryFromReader(message: MatchTimelineTournamentsResponse, reader: jspb.BinaryReader): MatchTimelineTournamentsResponse;
}

export namespace MatchTimelineTournamentsResponse {
  export type AsObject = {
    tournamentsList: Array<MatchTimelineTournamentsResponse.TournamentMatchCount.AsObject>,
  }

  export class TournamentMatchCount extends jspb.Message {
    hasTournament(): boolean;
    clearTournament(): void;
    getTournament(): bragi_common_pb.Tournament | undefined;
    setTournament(value?: bragi_common_pb.Tournament): void;

    getMatchCount(): number;
    setMatchCount(value: number): void;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): TournamentMatchCount.AsObject;
    static toObject(includeInstance: boolean, msg: TournamentMatchCount): TournamentMatchCount.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: TournamentMatchCount, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): TournamentMatchCount;
    static deserializeBinaryFromReader(message: TournamentMatchCount, reader: jspb.BinaryReader): TournamentMatchCount;
  }

  export namespace TournamentMatchCount {
    export type AsObject = {
      tournament?: bragi_common_pb.Tournament.AsObject,
      matchCount: number,
    }
  }
}

export class MatchTimelineRequest extends jspb.Message {
  getLiveOnly(): boolean;
  setLiveOnly(value: boolean): void;

  hasSport(): boolean;
  clearSport(): void;
  getSport(): bragi_common_pb.SportMap[keyof bragi_common_pb.SportMap];
  setSport(value: bragi_common_pb.SportMap[keyof bragi_common_pb.SportMap]): void;

  hasTournamentUrn(): boolean;
  clearTournamentUrn(): void;
  getTournamentUrn(): string;
  setTournamentUrn(value: string): void;

  hasMatchUrn(): boolean;
  clearMatchUrn(): void;
  getMatchUrn(): string;
  setMatchUrn(value: string): void;

  hasTeamName(): boolean;
  clearTeamName(): void;
  getTeamName(): string;
  setTeamName(value: string): void;

  hasIncludeEnded(): boolean;
  clearIncludeEnded(): void;
  getIncludeEnded(): boolean;
  setIncludeEnded(value: boolean): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): MatchTimelineRequest.AsObject;
  static toObject(includeInstance: boolean, msg: MatchTimelineRequest): MatchTimelineRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: MatchTimelineRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): MatchTimelineRequest;
  static deserializeBinaryFromReader(message: MatchTimelineRequest, reader: jspb.BinaryReader): MatchTimelineRequest;
}

export namespace MatchTimelineRequest {
  export type AsObject = {
    liveOnly: boolean,
    sport: bragi_common_pb.SportMap[keyof bragi_common_pb.SportMap],
    tournamentUrn: string,
    matchUrn: string,
    teamName: string,
    includeEnded: boolean,
  }
}

export class MatchTimelineResponse extends jspb.Message {
  clearMatchesList(): void;
  getMatchesList(): Array<bragi_common_pb.Match>;
  setMatchesList(value: Array<bragi_common_pb.Match>): void;
  addMatches(value?: bragi_common_pb.Match, index?: number): bragi_common_pb.Match;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): MatchTimelineResponse.AsObject;
  static toObject(includeInstance: boolean, msg: MatchTimelineResponse): MatchTimelineResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: MatchTimelineResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): MatchTimelineResponse;
  static deserializeBinaryFromReader(message: MatchTimelineResponse, reader: jspb.BinaryReader): MatchTimelineResponse;
}

export namespace MatchTimelineResponse {
  export type AsObject = {
    matchesList: Array<bragi_common_pb.Match.AsObject>,
  }
}

export class MatchTimelineSportsFeedRequest extends jspb.Message {
  getLiveOnly(): boolean;
  setLiveOnly(value: boolean): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): MatchTimelineSportsFeedRequest.AsObject;
  static toObject(includeInstance: boolean, msg: MatchTimelineSportsFeedRequest): MatchTimelineSportsFeedRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: MatchTimelineSportsFeedRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): MatchTimelineSportsFeedRequest;
  static deserializeBinaryFromReader(message: MatchTimelineSportsFeedRequest, reader: jspb.BinaryReader): MatchTimelineSportsFeedRequest;
}

export namespace MatchTimelineSportsFeedRequest {
  export type AsObject = {
    liveOnly: boolean,
  }
}

export class MatchTimelineSportsFeedResponse extends jspb.Message {
  clearSportsList(): void;
  getSportsList(): Array<MatchTimelineSportsFeedResponse.SportMatchCount>;
  setSportsList(value: Array<MatchTimelineSportsFeedResponse.SportMatchCount>): void;
  addSports(value?: MatchTimelineSportsFeedResponse.SportMatchCount, index?: number): MatchTimelineSportsFeedResponse.SportMatchCount;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): MatchTimelineSportsFeedResponse.AsObject;
  static toObject(includeInstance: boolean, msg: MatchTimelineSportsFeedResponse): MatchTimelineSportsFeedResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: MatchTimelineSportsFeedResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): MatchTimelineSportsFeedResponse;
  static deserializeBinaryFromReader(message: MatchTimelineSportsFeedResponse, reader: jspb.BinaryReader): MatchTimelineSportsFeedResponse;
}

export namespace MatchTimelineSportsFeedResponse {
  export type AsObject = {
    sportsList: Array<MatchTimelineSportsFeedResponse.SportMatchCount.AsObject>,
  }

  export class SportMatchCount extends jspb.Message {
    getSport(): bragi_common_pb.SportMap[keyof bragi_common_pb.SportMap];
    setSport(value: bragi_common_pb.SportMap[keyof bragi_common_pb.SportMap]): void;

    getMatchCount(): number;
    setMatchCount(value: number): void;

    clearSubsportsList(): void;
    getSubsportsList(): Array<SubsportMatchCount>;
    setSubsportsList(value: Array<SubsportMatchCount>): void;
    addSubsports(value?: SubsportMatchCount, index?: number): SubsportMatchCount;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): SportMatchCount.AsObject;
    static toObject(includeInstance: boolean, msg: SportMatchCount): SportMatchCount.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: SportMatchCount, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): SportMatchCount;
    static deserializeBinaryFromReader(message: SportMatchCount, reader: jspb.BinaryReader): SportMatchCount;
  }

  export namespace SportMatchCount {
    export type AsObject = {
      sport: bragi_common_pb.SportMap[keyof bragi_common_pb.SportMap],
      matchCount: number,
      subsportsList: Array<SubsportMatchCount.AsObject>,
    }
  }
}

export class MatchTimelineTournamentsFeedRequest extends jspb.Message {
  getLiveOnly(): boolean;
  setLiveOnly(value: boolean): void;

  getSport(): bragi_common_pb.SportMap[keyof bragi_common_pb.SportMap];
  setSport(value: bragi_common_pb.SportMap[keyof bragi_common_pb.SportMap]): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): MatchTimelineTournamentsFeedRequest.AsObject;
  static toObject(includeInstance: boolean, msg: MatchTimelineTournamentsFeedRequest): MatchTimelineTournamentsFeedRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: MatchTimelineTournamentsFeedRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): MatchTimelineTournamentsFeedRequest;
  static deserializeBinaryFromReader(message: MatchTimelineTournamentsFeedRequest, reader: jspb.BinaryReader): MatchTimelineTournamentsFeedRequest;
}

export namespace MatchTimelineTournamentsFeedRequest {
  export type AsObject = {
    liveOnly: boolean,
    sport: bragi_common_pb.SportMap[keyof bragi_common_pb.SportMap],
  }
}

export class MatchTimelineTournamentsFeedResponse extends jspb.Message {
  clearTournamentsList(): void;
  getTournamentsList(): Array<MatchTimelineTournamentsFeedResponse.TournamentMatchCount>;
  setTournamentsList(value: Array<MatchTimelineTournamentsFeedResponse.TournamentMatchCount>): void;
  addTournaments(value?: MatchTimelineTournamentsFeedResponse.TournamentMatchCount, index?: number): MatchTimelineTournamentsFeedResponse.TournamentMatchCount;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): MatchTimelineTournamentsFeedResponse.AsObject;
  static toObject(includeInstance: boolean, msg: MatchTimelineTournamentsFeedResponse): MatchTimelineTournamentsFeedResponse.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: MatchTimelineTournamentsFeedResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): MatchTimelineTournamentsFeedResponse;
  static deserializeBinaryFromReader(message: MatchTimelineTournamentsFeedResponse, reader: jspb.BinaryReader): MatchTimelineTournamentsFeedResponse;
}

export namespace MatchTimelineTournamentsFeedResponse {
  export type AsObject = {
    tournamentsList: Array<MatchTimelineTournamentsFeedResponse.TournamentMatchCount.AsObject>,
  }

  export class TournamentMatchCount extends jspb.Message {
    hasTournament(): boolean;
    clearTournament(): void;
    getTournament(): bragi_common_pb.Tournament | undefined;
    setTournament(value?: bragi_common_pb.Tournament): void;

    getMatchCount(): number;
    setMatchCount(value: number): void;

    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): TournamentMatchCount.AsObject;
    static toObject(includeInstance: boolean, msg: TournamentMatchCount): TournamentMatchCount.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: TournamentMatchCount, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): TournamentMatchCount;
    static deserializeBinaryFromReader(message: TournamentMatchCount, reader: jspb.BinaryReader): TournamentMatchCount;
  }

  export namespace TournamentMatchCount {
    export type AsObject = {
      tournament?: bragi_common_pb.Tournament.AsObject,
      matchCount: number,
    }
  }
}

export class MatchTimelineFeedRequest extends jspb.Message {
  getLiveOnly(): boolean;
  setLiveOnly(value: boolean): void;

  hasSport(): boolean;
  clearSport(): void;
  getSport(): bragi_common_pb.SportMap[keyof bragi_common_pb.SportMap];
  setSport(value: bragi_common_pb.SportMap[keyof bragi_common_pb.SportMap]): void;

  hasTournamentUrn(): boolean;
  clearTournamentUrn(): void;
  getTournamentUrn(): string;
  setTournamentUrn(value: string): void;

  hasMatchUrn(): boolean;
  clearMatchUrn(): void;
  getMatchUrn(): string;
  setMatchUrn(value: string): void;

  hasTeamName(): boolean;
  clearTeamName(): void;
  getTeamName(): string;
  setTeamName(value: string): void;

  hasIncludeEnded(): boolean;
  clearIncludeEnded(): void;
  getIncludeEnded(): boolean;
  setIncludeEnded(value: boolean): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): MatchTimelineFeedRequest.AsObject;
  static toObject(includeInstance: boolean, msg: MatchTimelineFeedRequest): MatchTimelineFeedRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: MatchTimelineFeedRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): MatchTimelineFeedRequest;
  static deserializeBinaryFromReader(message: MatchTimelineFeedRequest, reader: jspb.BinaryReader): MatchTimelineFeedRequest;
}

export namespace MatchTimelineFeedRequest {
  export type AsObject = {
    liveOnly: boolean,
    sport: bragi_common_pb.SportMap[keyof bragi_common_pb.SportMap],
    tournamentUrn: string,
    matchUrn: string,
    teamName: string,
    includeEnded: boolean,
  }
}

export class MatchTimelineFeedMessage extends jspb.Message {
  hasKeepalive(): boolean;
  clearKeepalive(): void;
  getKeepalive(): KeepAlive | undefined;
  setKeepalive(value?: KeepAlive): void;

  hasTimeline(): boolean;
  clearTimeline(): void;
  getTimeline(): bragi_common_pb.MatchTimeline | undefined;
  setTimeline(value?: bragi_common_pb.MatchTimeline): void;

  hasMatchUpdate(): boolean;
  clearMatchUpdate(): void;
  getMatchUpdate(): bragi_common_pb.Match | undefined;
  setMatchUpdate(value?: bragi_common_pb.Match): void;

  getPayloadCase(): MatchTimelineFeedMessage.PayloadCase;
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): MatchTimelineFeedMessage.AsObject;
  static toObject(includeInstance: boolean, msg: MatchTimelineFeedMessage): MatchTimelineFeedMessage.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: MatchTimelineFeedMessage, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): MatchTimelineFeedMessage;
  static deserializeBinaryFromReader(message: MatchTimelineFeedMessage, reader: jspb.BinaryReader): MatchTimelineFeedMessage;
}

export namespace MatchTimelineFeedMessage {
  export type AsObject = {
    keepalive?: KeepAlive.AsObject,
    timeline?: bragi_common_pb.MatchTimeline.AsObject,
    matchUpdate?: bragi_common_pb.Match.AsObject,
  }

  export enum PayloadCase {
    PAYLOAD_NOT_SET = 0,
    KEEPALIVE = 1,
    TIMELINE = 2,
    MATCH_UPDATE = 3,
  }
}

export class LiveDataFeedRequest extends jspb.Message {
  hasAfter(): boolean;
  clearAfter(): void;
  getAfter(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setAfter(value?: google_protobuf_timestamp_pb.Timestamp): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): LiveDataFeedRequest.AsObject;
  static toObject(includeInstance: boolean, msg: LiveDataFeedRequest): LiveDataFeedRequest.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: LiveDataFeedRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): LiveDataFeedRequest;
  static deserializeBinaryFromReader(message: LiveDataFeedRequest, reader: jspb.BinaryReader): LiveDataFeedRequest;
}

export namespace LiveDataFeedRequest {
  export type AsObject = {
    after?: google_protobuf_timestamp_pb.Timestamp.AsObject,
  }
}

export class LiveDataFeedMessage extends jspb.Message {
  hasKeepalive(): boolean;
  clearKeepalive(): void;
  getKeepalive(): KeepAlive | undefined;
  setKeepalive(value?: KeepAlive): void;

  hasMatch(): boolean;
  clearMatch(): void;
  getMatch(): MatchMessage | undefined;
  setMatch(value?: MatchMessage): void;

  getMessageCase(): LiveDataFeedMessage.MessageCase;
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): LiveDataFeedMessage.AsObject;
  static toObject(includeInstance: boolean, msg: LiveDataFeedMessage): LiveDataFeedMessage.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: LiveDataFeedMessage, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): LiveDataFeedMessage;
  static deserializeBinaryFromReader(message: LiveDataFeedMessage, reader: jspb.BinaryReader): LiveDataFeedMessage;
}

export namespace LiveDataFeedMessage {
  export type AsObject = {
    keepalive?: KeepAlive.AsObject,
    match?: MatchMessage.AsObject,
  }

  export enum MessageCase {
    MESSAGE_NOT_SET = 0,
    KEEPALIVE = 1,
    MATCH = 2,
  }
}

export class KeepAlive extends jspb.Message {
  hasTimestamp(): boolean;
  clearTimestamp(): void;
  getTimestamp(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setTimestamp(value?: google_protobuf_timestamp_pb.Timestamp): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): KeepAlive.AsObject;
  static toObject(includeInstance: boolean, msg: KeepAlive): KeepAlive.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: KeepAlive, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): KeepAlive;
  static deserializeBinaryFromReader(message: KeepAlive, reader: jspb.BinaryReader): KeepAlive;
}

export namespace KeepAlive {
  export type AsObject = {
    timestamp?: google_protobuf_timestamp_pb.Timestamp.AsObject,
  }
}

export class MatchMessage extends jspb.Message {
  hasAnnouncement(): boolean;
  clearAnnouncement(): void;
  getAnnouncement(): bragi_common_pb.AnnouncementUpdate | undefined;
  setAnnouncement(value?: bragi_common_pb.AnnouncementUpdate): void;

  hasCs2(): boolean;
  clearCs2(): void;
  getCs2(): bragi_cs2_pb.CS2MatchMessage | undefined;
  setCs2(value?: bragi_cs2_pb.CS2MatchMessage): void;

  hasCs2Duels(): boolean;
  clearCs2Duels(): void;
  getCs2Duels(): bragi_cs2_pb.CS2MatchMessage | undefined;
  setCs2Duels(value?: bragi_cs2_pb.CS2MatchMessage): void;

  hasDota2(): boolean;
  clearDota2(): void;
  getDota2(): bragi_dota2_pb.Dota2MatchMessage | undefined;
  setDota2(value?: bragi_dota2_pb.Dota2MatchMessage): void;

  hasRushSoccer(): boolean;
  clearRushSoccer(): void;
  getRushSoccer(): bragi_rush_soccer_pb.RushSoccerMatchMessage | undefined;
  setRushSoccer(value?: bragi_rush_soccer_pb.RushSoccerMatchMessage): void;

  hasLol(): boolean;
  clearLol(): void;
  getLol(): bragi_lol_pb.LolMatchMessage | undefined;
  setLol(value?: bragi_lol_pb.LolMatchMessage): void;

  hasRushBasketball(): boolean;
  clearRushBasketball(): void;
  getRushBasketball(): bragi_rush_basketball_pb.RushBasketballMatchMessage | undefined;
  setRushBasketball(value?: bragi_rush_basketball_pb.RushBasketballMatchMessage): void;

  hasValorant(): boolean;
  clearValorant(): void;
  getValorant(): bragi_valorant_pb.ValorantMatchMessage | undefined;
  setValorant(value?: bragi_valorant_pb.ValorantMatchMessage): void;

  hasRushCricket(): boolean;
  clearRushCricket(): void;
  getRushCricket(): bragi_rush_cricket_pb.RushCricketMatchMessage | undefined;
  setRushCricket(value?: bragi_rush_cricket_pb.RushCricketMatchMessage): void;

  hasVirtualSoccer(): boolean;
  clearVirtualSoccer(): void;
  getVirtualSoccer(): bragi_virtual_soccer_pb.VirtualSoccerMatchMessage | undefined;
  setVirtualSoccer(value?: bragi_virtual_soccer_pb.VirtualSoccerMatchMessage): void;

  hasRushMadden(): boolean;
  clearRushMadden(): void;
  getRushMadden(): bragi_rush_madden_pb.RushMaddenMatchMessage | undefined;
  setRushMadden(value?: bragi_rush_madden_pb.RushMaddenMatchMessage): void;

  hasRushHockey(): boolean;
  clearRushHockey(): void;
  getRushHockey(): bragi_rush_hockey_pb.RushHockeyMatchMessage | undefined;
  setRushHockey(value?: bragi_rush_hockey_pb.RushHockeyMatchMessage): void;

  hasTableTennis(): boolean;
  clearTableTennis(): void;
  getTableTennis(): bragi_table_tennis_pb.TableTennisMatchMessage | undefined;
  setTableTennis(value?: bragi_table_tennis_pb.TableTennisMatchMessage): void;

  getActiveDataSourceType(): number;
  setActiveDataSourceType(value: number): void;

  getSourceWatermark(): number;
  setSourceWatermark(value: number): void;

  getMessageCase(): MatchMessage.MessageCase;
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): MatchMessage.AsObject;
  static toObject(includeInstance: boolean, msg: MatchMessage): MatchMessage.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: MatchMessage, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): MatchMessage;
  static deserializeBinaryFromReader(message: MatchMessage, reader: jspb.BinaryReader): MatchMessage;
}

export namespace MatchMessage {
  export type AsObject = {
    announcement?: bragi_common_pb.AnnouncementUpdate.AsObject,
    cs2?: bragi_cs2_pb.CS2MatchMessage.AsObject,
    cs2Duels?: bragi_cs2_pb.CS2MatchMessage.AsObject,
    dota2?: bragi_dota2_pb.Dota2MatchMessage.AsObject,
    rushSoccer?: bragi_rush_soccer_pb.RushSoccerMatchMessage.AsObject,
    lol?: bragi_lol_pb.LolMatchMessage.AsObject,
    rushBasketball?: bragi_rush_basketball_pb.RushBasketballMatchMessage.AsObject,
    valorant?: bragi_valorant_pb.ValorantMatchMessage.AsObject,
    rushCricket?: bragi_rush_cricket_pb.RushCricketMatchMessage.AsObject,
    virtualSoccer?: bragi_virtual_soccer_pb.VirtualSoccerMatchMessage.AsObject,
    rushMadden?: bragi_rush_madden_pb.RushMaddenMatchMessage.AsObject,
    rushHockey?: bragi_rush_hockey_pb.RushHockeyMatchMessage.AsObject,
    tableTennis?: bragi_table_tennis_pb.TableTennisMatchMessage.AsObject,
    activeDataSourceType: number,
    sourceWatermark: number,
  }

  export enum MessageCase {
    MESSAGE_NOT_SET = 0,
    ANNOUNCEMENT = 1,
    CS2 = 2,
    CS2_DUELS = 3,
    DOTA2 = 4,
    RUSH_SOCCER = 5,
    LOL = 6,
    RUSH_BASKETBALL = 7,
    VALORANT = 8,
    RUSH_CRICKET = 9,
    VIRTUAL_SOCCER = 11,
    RUSH_MADDEN = 12,
    RUSH_HOCKEY = 13,
    TABLE_TENNIS = 14,
  }
}

export class MatchSnapshot extends jspb.Message {
  hasCs2(): boolean;
  clearCs2(): void;
  getCs2(): bragi_cs2_pb.CS2MatchSnapshot | undefined;
  setCs2(value?: bragi_cs2_pb.CS2MatchSnapshot): void;

  hasCs2Duels(): boolean;
  clearCs2Duels(): void;
  getCs2Duels(): bragi_cs2_pb.CS2MatchSnapshot | undefined;
  setCs2Duels(value?: bragi_cs2_pb.CS2MatchSnapshot): void;

  hasDota2(): boolean;
  clearDota2(): void;
  getDota2(): bragi_dota2_pb.Dota2MatchSnapshot | undefined;
  setDota2(value?: bragi_dota2_pb.Dota2MatchSnapshot): void;

  hasRushSoccer(): boolean;
  clearRushSoccer(): void;
  getRushSoccer(): bragi_rush_soccer_pb.RushSoccerMatchSnapshot | undefined;
  setRushSoccer(value?: bragi_rush_soccer_pb.RushSoccerMatchSnapshot): void;

  hasLol(): boolean;
  clearLol(): void;
  getLol(): bragi_lol_pb.LolMatchSnapshot | undefined;
  setLol(value?: bragi_lol_pb.LolMatchSnapshot): void;

  hasRushBasketball(): boolean;
  clearRushBasketball(): void;
  getRushBasketball(): bragi_rush_basketball_pb.RushBasketballMatchSnapshot | undefined;
  setRushBasketball(value?: bragi_rush_basketball_pb.RushBasketballMatchSnapshot): void;

  hasValorant(): boolean;
  clearValorant(): void;
  getValorant(): bragi_valorant_pb.ValorantMatchSnapshot | undefined;
  setValorant(value?: bragi_valorant_pb.ValorantMatchSnapshot): void;

  hasRushCricket(): boolean;
  clearRushCricket(): void;
  getRushCricket(): bragi_rush_cricket_pb.RushCricketMatchSnapshot | undefined;
  setRushCricket(value?: bragi_rush_cricket_pb.RushCricketMatchSnapshot): void;

  hasVirtualSoccer(): boolean;
  clearVirtualSoccer(): void;
  getVirtualSoccer(): bragi_virtual_soccer_pb.VirtualSoccerMatchSnapshot | undefined;
  setVirtualSoccer(value?: bragi_virtual_soccer_pb.VirtualSoccerMatchSnapshot): void;

  hasRushMadden(): boolean;
  clearRushMadden(): void;
  getRushMadden(): bragi_rush_madden_pb.RushMaddenMatchSnapshot | undefined;
  setRushMadden(value?: bragi_rush_madden_pb.RushMaddenMatchSnapshot): void;

  hasRushHockey(): boolean;
  clearRushHockey(): void;
  getRushHockey(): bragi_rush_hockey_pb.RushHockeyMatchSnapshot | undefined;
  setRushHockey(value?: bragi_rush_hockey_pb.RushHockeyMatchSnapshot): void;

  hasTableTennis(): boolean;
  clearTableTennis(): void;
  getTableTennis(): bragi_table_tennis_pb.TableTennisMatchSnapshot | undefined;
  setTableTennis(value?: bragi_table_tennis_pb.TableTennisMatchSnapshot): void;

  getActiveDataSourceType(): number;
  setActiveDataSourceType(value: number): void;

  getSourceWatermark(): number;
  setSourceWatermark(value: number): void;

  getSnapshotCase(): MatchSnapshot.SnapshotCase;
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): MatchSnapshot.AsObject;
  static toObject(includeInstance: boolean, msg: MatchSnapshot): MatchSnapshot.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: MatchSnapshot, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): MatchSnapshot;
  static deserializeBinaryFromReader(message: MatchSnapshot, reader: jspb.BinaryReader): MatchSnapshot;
}

export namespace MatchSnapshot {
  export type AsObject = {
    cs2?: bragi_cs2_pb.CS2MatchSnapshot.AsObject,
    cs2Duels?: bragi_cs2_pb.CS2MatchSnapshot.AsObject,
    dota2?: bragi_dota2_pb.Dota2MatchSnapshot.AsObject,
    rushSoccer?: bragi_rush_soccer_pb.RushSoccerMatchSnapshot.AsObject,
    lol?: bragi_lol_pb.LolMatchSnapshot.AsObject,
    rushBasketball?: bragi_rush_basketball_pb.RushBasketballMatchSnapshot.AsObject,
    valorant?: bragi_valorant_pb.ValorantMatchSnapshot.AsObject,
    rushCricket?: bragi_rush_cricket_pb.RushCricketMatchSnapshot.AsObject,
    virtualSoccer?: bragi_virtual_soccer_pb.VirtualSoccerMatchSnapshot.AsObject,
    rushMadden?: bragi_rush_madden_pb.RushMaddenMatchSnapshot.AsObject,
    rushHockey?: bragi_rush_hockey_pb.RushHockeyMatchSnapshot.AsObject,
    tableTennis?: bragi_table_tennis_pb.TableTennisMatchSnapshot.AsObject,
    activeDataSourceType: number,
    sourceWatermark: number,
  }

  export enum SnapshotCase {
    SNAPSHOT_NOT_SET = 0,
    CS2 = 1,
    CS2_DUELS = 2,
    DOTA2 = 3,
    RUSH_SOCCER = 4,
    LOL = 5,
    RUSH_BASKETBALL = 6,
    VALORANT = 7,
    RUSH_CRICKET = 8,
    VIRTUAL_SOCCER = 10,
    RUSH_MADDEN = 11,
    RUSH_HOCKEY = 12,
    TABLE_TENNIS = 13,
  }
}

export class MatchState extends jspb.Message {
  hasCs2(): boolean;
  clearCs2(): void;
  getCs2(): bragi_cs2_pb.CS2MatchState | undefined;
  setCs2(value?: bragi_cs2_pb.CS2MatchState): void;

  hasCs2Duels(): boolean;
  clearCs2Duels(): void;
  getCs2Duels(): bragi_cs2_pb.CS2MatchState | undefined;
  setCs2Duels(value?: bragi_cs2_pb.CS2MatchState): void;

  hasDota2(): boolean;
  clearDota2(): void;
  getDota2(): bragi_dota2_pb.Dota2MatchState | undefined;
  setDota2(value?: bragi_dota2_pb.Dota2MatchState): void;

  hasRushSoccer(): boolean;
  clearRushSoccer(): void;
  getRushSoccer(): bragi_rush_soccer_pb.RushSoccerMatchState | undefined;
  setRushSoccer(value?: bragi_rush_soccer_pb.RushSoccerMatchState): void;

  hasLol(): boolean;
  clearLol(): void;
  getLol(): bragi_lol_pb.LolMatchState | undefined;
  setLol(value?: bragi_lol_pb.LolMatchState): void;

  hasRushBasketball(): boolean;
  clearRushBasketball(): void;
  getRushBasketball(): bragi_rush_basketball_pb.RushBasketballMatchState | undefined;
  setRushBasketball(value?: bragi_rush_basketball_pb.RushBasketballMatchState): void;

  hasValorant(): boolean;
  clearValorant(): void;
  getValorant(): bragi_valorant_pb.ValorantMatchState | undefined;
  setValorant(value?: bragi_valorant_pb.ValorantMatchState): void;

  hasRushCricket(): boolean;
  clearRushCricket(): void;
  getRushCricket(): bragi_rush_cricket_pb.RushCricketMatchState | undefined;
  setRushCricket(value?: bragi_rush_cricket_pb.RushCricketMatchState): void;

  hasVirtualSoccer(): boolean;
  clearVirtualSoccer(): void;
  getVirtualSoccer(): bragi_virtual_soccer_pb.VirtualSoccerMatchState | undefined;
  setVirtualSoccer(value?: bragi_virtual_soccer_pb.VirtualSoccerMatchState): void;

  hasRushMadden(): boolean;
  clearRushMadden(): void;
  getRushMadden(): bragi_rush_madden_pb.RushMaddenMatchState | undefined;
  setRushMadden(value?: bragi_rush_madden_pb.RushMaddenMatchState): void;

  hasRushHockey(): boolean;
  clearRushHockey(): void;
  getRushHockey(): bragi_rush_hockey_pb.RushHockeyMatchState | undefined;
  setRushHockey(value?: bragi_rush_hockey_pb.RushHockeyMatchState): void;

  hasTableTennis(): boolean;
  clearTableTennis(): void;
  getTableTennis(): bragi_table_tennis_pb.TableTennisMatchState | undefined;
  setTableTennis(value?: bragi_table_tennis_pb.TableTennisMatchState): void;

  getStateCase(): MatchState.StateCase;
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): MatchState.AsObject;
  static toObject(includeInstance: boolean, msg: MatchState): MatchState.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: MatchState, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): MatchState;
  static deserializeBinaryFromReader(message: MatchState, reader: jspb.BinaryReader): MatchState;
}

export namespace MatchState {
  export type AsObject = {
    cs2?: bragi_cs2_pb.CS2MatchState.AsObject,
    cs2Duels?: bragi_cs2_pb.CS2MatchState.AsObject,
    dota2?: bragi_dota2_pb.Dota2MatchState.AsObject,
    rushSoccer?: bragi_rush_soccer_pb.RushSoccerMatchState.AsObject,
    lol?: bragi_lol_pb.LolMatchState.AsObject,
    rushBasketball?: bragi_rush_basketball_pb.RushBasketballMatchState.AsObject,
    valorant?: bragi_valorant_pb.ValorantMatchState.AsObject,
    rushCricket?: bragi_rush_cricket_pb.RushCricketMatchState.AsObject,
    virtualSoccer?: bragi_virtual_soccer_pb.VirtualSoccerMatchState.AsObject,
    rushMadden?: bragi_rush_madden_pb.RushMaddenMatchState.AsObject,
    rushHockey?: bragi_rush_hockey_pb.RushHockeyMatchState.AsObject,
    tableTennis?: bragi_table_tennis_pb.TableTennisMatchState.AsObject,
  }

  export enum StateCase {
    STATE_NOT_SET = 0,
    CS2 = 1,
    CS2_DUELS = 2,
    DOTA2 = 3,
    RUSH_SOCCER = 4,
    LOL = 5,
    RUSH_BASKETBALL = 6,
    VALORANT = 7,
    RUSH_CRICKET = 8,
    VIRTUAL_SOCCER = 9,
    RUSH_MADDEN = 10,
    RUSH_HOCKEY = 11,
    TABLE_TENNIS = 12,
  }
}

