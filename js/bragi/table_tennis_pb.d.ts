// package: bragi
// file: bragi/table_tennis.proto

import * as jspb from "google-protobuf";
import * as google_protobuf_timestamp_pb from "google-protobuf/google/protobuf/timestamp_pb";
import * as bragi_common_pb from "../bragi/common_pb";

export class TableTennisMatchMessage extends jspb.Message {
  getMatchUrn(): string;
  setMatchUrn(value: string): void;

  getSequence(): number;
  setSequence(value: number): void;

  hasTimestamp(): boolean;
  clearTimestamp(): void;
  getTimestamp(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setTimestamp(value?: google_protobuf_timestamp_pb.Timestamp): void;

  getDataStatus(): bragi_common_pb.DataStatusMap[keyof bragi_common_pb.DataStatusMap];
  setDataStatus(value: bragi_common_pb.DataStatusMap[keyof bragi_common_pb.DataStatusMap]): void;

  hasPayload(): boolean;
  clearPayload(): void;
  getPayload(): TableTennisMatchMessage.Payload | undefined;
  setPayload(value?: TableTennisMatchMessage.Payload): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TableTennisMatchMessage.AsObject;
  static toObject(includeInstance: boolean, msg: TableTennisMatchMessage): TableTennisMatchMessage.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TableTennisMatchMessage, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TableTennisMatchMessage;
  static deserializeBinaryFromReader(message: TableTennisMatchMessage, reader: jspb.BinaryReader): TableTennisMatchMessage;
}

export namespace TableTennisMatchMessage {
  export type AsObject = {
    matchUrn: string,
    sequence: number,
    timestamp?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    dataStatus: bragi_common_pb.DataStatusMap[keyof bragi_common_pb.DataStatusMap],
    payload?: TableTennisMatchMessage.Payload.AsObject,
  }

  export class Payload extends jspb.Message {
    hasSnapshot(): boolean;
    clearSnapshot(): void;
    getSnapshot(): TableTennisMatchSnapshot | undefined;
    setSnapshot(value?: TableTennisMatchSnapshot): void;

    hasUpdate(): boolean;
    clearUpdate(): void;
    getUpdate(): TableTennisMatchUpdate | undefined;
    setUpdate(value?: TableTennisMatchUpdate): void;

    getPayloadCase(): Payload.PayloadCase;
    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): Payload.AsObject;
    static toObject(includeInstance: boolean, msg: Payload): Payload.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: Payload, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): Payload;
    static deserializeBinaryFromReader(message: Payload, reader: jspb.BinaryReader): Payload;
  }

  export namespace Payload {
    export type AsObject = {
      snapshot?: TableTennisMatchSnapshot.AsObject,
      update?: TableTennisMatchUpdate.AsObject,
    }

    export enum PayloadCase {
      PAYLOAD_NOT_SET = 0,
      SNAPSHOT = 1,
      UPDATE = 2,
    }
  }
}

export class TableTennisMatchSnapshot extends jspb.Message {
  getMatchUrn(): string;
  setMatchUrn(value: string): void;

  getSequence(): number;
  setSequence(value: number): void;

  hasTimestamp(): boolean;
  clearTimestamp(): void;
  getTimestamp(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setTimestamp(value?: google_protobuf_timestamp_pb.Timestamp): void;

  getDataStatus(): bragi_common_pb.DataStatusMap[keyof bragi_common_pb.DataStatusMap];
  setDataStatus(value: bragi_common_pb.DataStatusMap[keyof bragi_common_pb.DataStatusMap]): void;

  clearAnnouncementsList(): void;
  getAnnouncementsList(): Array<bragi_common_pb.Announcement>;
  setAnnouncementsList(value: Array<bragi_common_pb.Announcement>): void;
  addAnnouncements(value?: bragi_common_pb.Announcement, index?: number): bragi_common_pb.Announcement;

  hasMatchState(): boolean;
  clearMatchState(): void;
  getMatchState(): TableTennisMatchState | undefined;
  setMatchState(value?: TableTennisMatchState): void;

  hasTournament(): boolean;
  clearTournament(): void;
  getTournament(): bragi_common_pb.Tournament | undefined;
  setTournament(value?: bragi_common_pb.Tournament): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TableTennisMatchSnapshot.AsObject;
  static toObject(includeInstance: boolean, msg: TableTennisMatchSnapshot): TableTennisMatchSnapshot.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TableTennisMatchSnapshot, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TableTennisMatchSnapshot;
  static deserializeBinaryFromReader(message: TableTennisMatchSnapshot, reader: jspb.BinaryReader): TableTennisMatchSnapshot;
}

export namespace TableTennisMatchSnapshot {
  export type AsObject = {
    matchUrn: string,
    sequence: number,
    timestamp?: google_protobuf_timestamp_pb.Timestamp.AsObject,
    dataStatus: bragi_common_pb.DataStatusMap[keyof bragi_common_pb.DataStatusMap],
    announcementsList: Array<bragi_common_pb.Announcement.AsObject>,
    matchState?: TableTennisMatchState.AsObject,
    tournament?: bragi_common_pb.Tournament.AsObject,
  }
}

export class TableTennisMatchUpdate extends jspb.Message {
  hasPayload(): boolean;
  clearPayload(): void;
  getPayload(): TableTennisMatchUpdate.Payload | undefined;
  setPayload(value?: TableTennisMatchUpdate.Payload): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TableTennisMatchUpdate.AsObject;
  static toObject(includeInstance: boolean, msg: TableTennisMatchUpdate): TableTennisMatchUpdate.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TableTennisMatchUpdate, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TableTennisMatchUpdate;
  static deserializeBinaryFromReader(message: TableTennisMatchUpdate, reader: jspb.BinaryReader): TableTennisMatchUpdate;
}

export namespace TableTennisMatchUpdate {
  export type AsObject = {
    payload?: TableTennisMatchUpdate.Payload.AsObject,
  }

  export class Payload extends jspb.Message {
    hasMatchState(): boolean;
    clearMatchState(): void;
    getMatchState(): TableTennisMatchState | undefined;
    setMatchState(value?: TableTennisMatchState): void;

    hasPartialUpdates(): boolean;
    clearPartialUpdates(): void;
    getPartialUpdates(): TableTennisMatchStatePartialUpdates | undefined;
    setPartialUpdates(value?: TableTennisMatchStatePartialUpdates): void;

    getPayloadCase(): Payload.PayloadCase;
    serializeBinary(): Uint8Array;
    toObject(includeInstance?: boolean): Payload.AsObject;
    static toObject(includeInstance: boolean, msg: Payload): Payload.AsObject;
    static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
    static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
    static serializeBinaryToWriter(message: Payload, writer: jspb.BinaryWriter): void;
    static deserializeBinary(bytes: Uint8Array): Payload;
    static deserializeBinaryFromReader(message: Payload, reader: jspb.BinaryReader): Payload;
  }

  export namespace Payload {
    export type AsObject = {
      matchState?: TableTennisMatchState.AsObject,
      partialUpdates?: TableTennisMatchStatePartialUpdates.AsObject,
    }

    export enum PayloadCase {
      PAYLOAD_NOT_SET = 0,
      MATCH_STATE = 1,
      PARTIAL_UPDATES = 2,
    }
  }
}

export class TableTennisMatchStatePartialUpdates extends jspb.Message {
  clearUpdatesList(): void;
  getUpdatesList(): Array<TableTennisMatchStatePartialUpdate>;
  setUpdatesList(value: Array<TableTennisMatchStatePartialUpdate>): void;
  addUpdates(value?: TableTennisMatchStatePartialUpdate, index?: number): TableTennisMatchStatePartialUpdate;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TableTennisMatchStatePartialUpdates.AsObject;
  static toObject(includeInstance: boolean, msg: TableTennisMatchStatePartialUpdates): TableTennisMatchStatePartialUpdates.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TableTennisMatchStatePartialUpdates, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TableTennisMatchStatePartialUpdates;
  static deserializeBinaryFromReader(message: TableTennisMatchStatePartialUpdates, reader: jspb.BinaryReader): TableTennisMatchStatePartialUpdates;
}

export namespace TableTennisMatchStatePartialUpdates {
  export type AsObject = {
    updatesList: Array<TableTennisMatchStatePartialUpdate.AsObject>,
  }
}

export class TableTennisMatchStatePartialUpdate extends jspb.Message {
  hasScore(): boolean;
  clearScore(): void;
  getScore(): TableTennisMatchScoreState | undefined;
  setScore(value?: TableTennisMatchScoreState): void;

  hasCompletedGames(): boolean;
  clearCompletedGames(): void;
  getCompletedGames(): TableTennisCompletedGamesState | undefined;
  setCompletedGames(value?: TableTennisCompletedGamesState): void;

  hasCurrentGameState(): boolean;
  clearCurrentGameState(): void;
  getCurrentGameState(): TableTennisCurrentGameState | undefined;
  setCurrentGameState(value?: TableTennisCurrentGameState): void;

  hasCurrentGameStatePartialUpdate(): boolean;
  clearCurrentGameStatePartialUpdate(): void;
  getCurrentGameStatePartialUpdate(): TableTennisCurrentGameStatePartialUpdate | undefined;
  setCurrentGameStatePartialUpdate(value?: TableTennisCurrentGameStatePartialUpdate): void;

  hasTimeline(): boolean;
  clearTimeline(): void;
  getTimeline(): TableTennisTimelineState | undefined;
  setTimeline(value?: TableTennisTimelineState): void;

  getUpdateCase(): TableTennisMatchStatePartialUpdate.UpdateCase;
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TableTennisMatchStatePartialUpdate.AsObject;
  static toObject(includeInstance: boolean, msg: TableTennisMatchStatePartialUpdate): TableTennisMatchStatePartialUpdate.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TableTennisMatchStatePartialUpdate, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TableTennisMatchStatePartialUpdate;
  static deserializeBinaryFromReader(message: TableTennisMatchStatePartialUpdate, reader: jspb.BinaryReader): TableTennisMatchStatePartialUpdate;
}

export namespace TableTennisMatchStatePartialUpdate {
  export type AsObject = {
    score?: TableTennisMatchScoreState.AsObject,
    completedGames?: TableTennisCompletedGamesState.AsObject,
    currentGameState?: TableTennisCurrentGameState.AsObject,
    currentGameStatePartialUpdate?: TableTennisCurrentGameStatePartialUpdate.AsObject,
    timeline?: TableTennisTimelineState.AsObject,
  }

  export enum UpdateCase {
    UPDATE_NOT_SET = 0,
    SCORE = 1,
    COMPLETED_GAMES = 2,
    CURRENT_GAME_STATE = 3,
    CURRENT_GAME_STATE_PARTIAL_UPDATE = 4,
    TIMELINE = 5,
  }
}

export class TableTennisMatchState extends jspb.Message {
  getMatchUrn(): string;
  setMatchUrn(value: string): void;

  getMatchType(): bragi_common_pb.BestOfTypeMap[keyof bragi_common_pb.BestOfTypeMap];
  setMatchType(value: bragi_common_pb.BestOfTypeMap[keyof bragi_common_pb.BestOfTypeMap]): void;

  hasHomeTeam(): boolean;
  clearHomeTeam(): void;
  getHomeTeam(): bragi_common_pb.Team | undefined;
  setHomeTeam(value?: bragi_common_pb.Team): void;

  hasAwayTeam(): boolean;
  clearAwayTeam(): void;
  getAwayTeam(): bragi_common_pb.Team | undefined;
  setAwayTeam(value?: bragi_common_pb.Team): void;

  hasScore(): boolean;
  clearScore(): void;
  getScore(): TableTennisMatchScoreState | undefined;
  setScore(value?: TableTennisMatchScoreState): void;

  hasCompletedGames(): boolean;
  clearCompletedGames(): void;
  getCompletedGames(): TableTennisCompletedGamesState | undefined;
  setCompletedGames(value?: TableTennisCompletedGamesState): void;

  getMatchStatus(): bragi_common_pb.MatchStatusTypeMap[keyof bragi_common_pb.MatchStatusTypeMap];
  setMatchStatus(value: bragi_common_pb.MatchStatusTypeMap[keyof bragi_common_pb.MatchStatusTypeMap]): void;

  hasTimeline(): boolean;
  clearTimeline(): void;
  getTimeline(): TableTennisTimelineState | undefined;
  setTimeline(value?: TableTennisTimelineState): void;

  hasCurrentGame(): boolean;
  clearCurrentGame(): void;
  getCurrentGame(): TableTennisCurrentGameState | undefined;
  setCurrentGame(value?: TableTennisCurrentGameState): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TableTennisMatchState.AsObject;
  static toObject(includeInstance: boolean, msg: TableTennisMatchState): TableTennisMatchState.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TableTennisMatchState, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TableTennisMatchState;
  static deserializeBinaryFromReader(message: TableTennisMatchState, reader: jspb.BinaryReader): TableTennisMatchState;
}

export namespace TableTennisMatchState {
  export type AsObject = {
    matchUrn: string,
    matchType: bragi_common_pb.BestOfTypeMap[keyof bragi_common_pb.BestOfTypeMap],
    homeTeam?: bragi_common_pb.Team.AsObject,
    awayTeam?: bragi_common_pb.Team.AsObject,
    score?: TableTennisMatchScoreState.AsObject,
    completedGames?: TableTennisCompletedGamesState.AsObject,
    matchStatus: bragi_common_pb.MatchStatusTypeMap[keyof bragi_common_pb.MatchStatusTypeMap],
    timeline?: TableTennisTimelineState.AsObject,
    currentGame?: TableTennisCurrentGameState.AsObject,
  }
}

export class TableTennisMatchScoreState extends jspb.Message {
  getHomeScore(): number;
  setHomeScore(value: number): void;

  getAwayScore(): number;
  setAwayScore(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TableTennisMatchScoreState.AsObject;
  static toObject(includeInstance: boolean, msg: TableTennisMatchScoreState): TableTennisMatchScoreState.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TableTennisMatchScoreState, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TableTennisMatchScoreState;
  static deserializeBinaryFromReader(message: TableTennisMatchScoreState, reader: jspb.BinaryReader): TableTennisMatchScoreState;
}

export namespace TableTennisMatchScoreState {
  export type AsObject = {
    homeScore: number,
    awayScore: number,
  }
}

export class TableTennisCompletedGamesState extends jspb.Message {
  clearGamesList(): void;
  getGamesList(): Array<TableTennisCompletedGame>;
  setGamesList(value: Array<TableTennisCompletedGame>): void;
  addGames(value?: TableTennisCompletedGame, index?: number): TableTennisCompletedGame;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TableTennisCompletedGamesState.AsObject;
  static toObject(includeInstance: boolean, msg: TableTennisCompletedGamesState): TableTennisCompletedGamesState.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TableTennisCompletedGamesState, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TableTennisCompletedGamesState;
  static deserializeBinaryFromReader(message: TableTennisCompletedGamesState, reader: jspb.BinaryReader): TableTennisCompletedGamesState;
}

export namespace TableTennisCompletedGamesState {
  export type AsObject = {
    gamesList: Array<TableTennisCompletedGame.AsObject>,
  }
}

export class TableTennisCompletedGame extends jspb.Message {
  getGameNumber(): number;
  setGameNumber(value: number): void;

  getHomePoints(): number;
  setHomePoints(value: number): void;

  getAwayPoints(): number;
  setAwayPoints(value: number): void;

  getWinner(): TableTennisSideMap[keyof TableTennisSideMap];
  setWinner(value: TableTennisSideMap[keyof TableTennisSideMap]): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TableTennisCompletedGame.AsObject;
  static toObject(includeInstance: boolean, msg: TableTennisCompletedGame): TableTennisCompletedGame.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TableTennisCompletedGame, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TableTennisCompletedGame;
  static deserializeBinaryFromReader(message: TableTennisCompletedGame, reader: jspb.BinaryReader): TableTennisCompletedGame;
}

export namespace TableTennisCompletedGame {
  export type AsObject = {
    gameNumber: number,
    homePoints: number,
    awayPoints: number,
    winner: TableTennisSideMap[keyof TableTennisSideMap],
  }
}

export class TableTennisCurrentGameStatePartialUpdate extends jspb.Message {
  hasGameNumber(): boolean;
  clearGameNumber(): void;
  getGameNumber(): number;
  setGameNumber(value: number): void;

  hasPointsPlayed(): boolean;
  clearPointsPlayed(): void;
  getPointsPlayed(): number;
  setPointsPlayed(value: number): void;

  hasServeSide(): boolean;
  clearServeSide(): void;
  getServeSide(): TableTennisSideMap[keyof TableTennisSideMap];
  setServeSide(value: TableTennisSideMap[keyof TableTennisSideMap]): void;

  hasFirstServeSide(): boolean;
  clearFirstServeSide(): void;
  getFirstServeSide(): TableTennisSideMap[keyof TableTennisSideMap];
  setFirstServeSide(value: TableTennisSideMap[keyof TableTennisSideMap]): void;

  hasTeamCurrentGameState(): boolean;
  clearTeamCurrentGameState(): void;
  getTeamCurrentGameState(): TableTennisTeamCurrentGameState | undefined;
  setTeamCurrentGameState(value?: TableTennisTeamCurrentGameState): void;

  getUpdateCase(): TableTennisCurrentGameStatePartialUpdate.UpdateCase;
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TableTennisCurrentGameStatePartialUpdate.AsObject;
  static toObject(includeInstance: boolean, msg: TableTennisCurrentGameStatePartialUpdate): TableTennisCurrentGameStatePartialUpdate.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TableTennisCurrentGameStatePartialUpdate, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TableTennisCurrentGameStatePartialUpdate;
  static deserializeBinaryFromReader(message: TableTennisCurrentGameStatePartialUpdate, reader: jspb.BinaryReader): TableTennisCurrentGameStatePartialUpdate;
}

export namespace TableTennisCurrentGameStatePartialUpdate {
  export type AsObject = {
    gameNumber: number,
    pointsPlayed: number,
    serveSide: TableTennisSideMap[keyof TableTennisSideMap],
    firstServeSide: TableTennisSideMap[keyof TableTennisSideMap],
    teamCurrentGameState?: TableTennisTeamCurrentGameState.AsObject,
  }

  export enum UpdateCase {
    UPDATE_NOT_SET = 0,
    GAME_NUMBER = 1,
    POINTS_PLAYED = 2,
    SERVE_SIDE = 3,
    FIRST_SERVE_SIDE = 4,
    TEAM_CURRENT_GAME_STATE = 5,
  }
}

export class TableTennisCurrentGameState extends jspb.Message {
  getGameNumber(): number;
  setGameNumber(value: number): void;

  getPointsPlayed(): number;
  setPointsPlayed(value: number): void;

  getServeSide(): TableTennisSideMap[keyof TableTennisSideMap];
  setServeSide(value: TableTennisSideMap[keyof TableTennisSideMap]): void;

  getFirstServeSide(): TableTennisSideMap[keyof TableTennisSideMap];
  setFirstServeSide(value: TableTennisSideMap[keyof TableTennisSideMap]): void;

  getTeamsMap(): jspb.Map<string, TableTennisTeamCurrentGameState>;
  clearTeamsMap(): void;
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TableTennisCurrentGameState.AsObject;
  static toObject(includeInstance: boolean, msg: TableTennisCurrentGameState): TableTennisCurrentGameState.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TableTennisCurrentGameState, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TableTennisCurrentGameState;
  static deserializeBinaryFromReader(message: TableTennisCurrentGameState, reader: jspb.BinaryReader): TableTennisCurrentGameState;
}

export namespace TableTennisCurrentGameState {
  export type AsObject = {
    gameNumber: number,
    pointsPlayed: number,
    serveSide: TableTennisSideMap[keyof TableTennisSideMap],
    firstServeSide: TableTennisSideMap[keyof TableTennisSideMap],
    teamsMap: Array<[string, TableTennisTeamCurrentGameState.AsObject]>,
  }
}

export class TableTennisTeamCurrentGameState extends jspb.Message {
  getTeamUrn(): string;
  setTeamUrn(value: string): void;

  hasCurrentGame(): boolean;
  clearCurrentGame(): void;
  getCurrentGame(): TableTennisGamePoints | undefined;
  setCurrentGame(value?: TableTennisGamePoints): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TableTennisTeamCurrentGameState.AsObject;
  static toObject(includeInstance: boolean, msg: TableTennisTeamCurrentGameState): TableTennisTeamCurrentGameState.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TableTennisTeamCurrentGameState, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TableTennisTeamCurrentGameState;
  static deserializeBinaryFromReader(message: TableTennisTeamCurrentGameState, reader: jspb.BinaryReader): TableTennisTeamCurrentGameState;
}

export namespace TableTennisTeamCurrentGameState {
  export type AsObject = {
    teamUrn: string,
    currentGame?: TableTennisGamePoints.AsObject,
  }
}

export class TableTennisGamePoints extends jspb.Message {
  getGameNumber(): number;
  setGameNumber(value: number): void;

  getPoints(): number;
  setPoints(value: number): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TableTennisGamePoints.AsObject;
  static toObject(includeInstance: boolean, msg: TableTennisGamePoints): TableTennisGamePoints.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TableTennisGamePoints, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TableTennisGamePoints;
  static deserializeBinaryFromReader(message: TableTennisGamePoints, reader: jspb.BinaryReader): TableTennisGamePoints;
}

export namespace TableTennisGamePoints {
  export type AsObject = {
    gameNumber: number,
    points: number,
  }
}

export class TableTennisTimelineState extends jspb.Message {
  clearEventsList(): void;
  getEventsList(): Array<TableTennisTimelineEvent>;
  setEventsList(value: Array<TableTennisTimelineEvent>): void;
  addEvents(value?: TableTennisTimelineEvent, index?: number): TableTennisTimelineEvent;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TableTennisTimelineState.AsObject;
  static toObject(includeInstance: boolean, msg: TableTennisTimelineState): TableTennisTimelineState.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TableTennisTimelineState, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TableTennisTimelineState;
  static deserializeBinaryFromReader(message: TableTennisTimelineState, reader: jspb.BinaryReader): TableTennisTimelineState;
}

export namespace TableTennisTimelineState {
  export type AsObject = {
    eventsList: Array<TableTennisTimelineEvent.AsObject>,
  }
}

export class TableTennisTimelineEvent extends jspb.Message {
  getTeamUrn(): string;
  setTeamUrn(value: string): void;

  getEventType(): TableTennisEventTypeMap[keyof TableTennisEventTypeMap];
  setEventType(value: TableTennisEventTypeMap[keyof TableTennisEventTypeMap]): void;

  getGameNumber(): number;
  setGameNumber(value: number): void;

  getPointNumber(): number;
  setPointNumber(value: number): void;

  hasTimestamp(): boolean;
  clearTimestamp(): void;
  getTimestamp(): google_protobuf_timestamp_pb.Timestamp | undefined;
  setTimestamp(value?: google_protobuf_timestamp_pb.Timestamp): void;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TableTennisTimelineEvent.AsObject;
  static toObject(includeInstance: boolean, msg: TableTennisTimelineEvent): TableTennisTimelineEvent.AsObject;
  static extensions: {[key: number]: jspb.ExtensionFieldInfo<jspb.Message>};
  static extensionsBinary: {[key: number]: jspb.ExtensionFieldBinaryInfo<jspb.Message>};
  static serializeBinaryToWriter(message: TableTennisTimelineEvent, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TableTennisTimelineEvent;
  static deserializeBinaryFromReader(message: TableTennisTimelineEvent, reader: jspb.BinaryReader): TableTennisTimelineEvent;
}

export namespace TableTennisTimelineEvent {
  export type AsObject = {
    teamUrn: string,
    eventType: TableTennisEventTypeMap[keyof TableTennisEventTypeMap],
    gameNumber: number,
    pointNumber: number,
    timestamp?: google_protobuf_timestamp_pb.Timestamp.AsObject,
  }
}

export interface TableTennisSideMap {
  TABLE_TENNIS_SIDE_UNSPECIFIED: 0;
  TABLE_TENNIS_SIDE_HOME: 1;
  TABLE_TENNIS_SIDE_AWAY: 2;
}

export const TableTennisSide: TableTennisSideMap;

export interface TableTennisEventTypeMap {
  TABLE_TENNIS_EVENT_TYPE_UNSPECIFIED: 0;
  TABLE_TENNIS_EVENT_TYPE_POINT: 1;
  TABLE_TENNIS_EVENT_TYPE_GAME_CHANGE: 10;
  TABLE_TENNIS_EVENT_TYPE_MATCH_END: 11;
}

export const TableTennisEventType: TableTennisEventTypeMap;

