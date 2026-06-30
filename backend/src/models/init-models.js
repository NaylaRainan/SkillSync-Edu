var DataTypes = require("sequelize").DataTypes;
var _assessment_results = require("./assessment_results");
var _audit_log_entries = require("./audit_log_entries");
var _availability = require("./availability");
var _badges = require("./badges");
var _buckets = require("./buckets");
var _buckets_analytics = require("./buckets_analytics");
var _buckets_vectors = require("./buckets_vectors");
var _career_milestones = require("./career_milestones");
var _career_path_skills = require("./career_path_skills");
var _career_paths = require("./career_paths");
var _categories = require("./categories");
var _chats = require("./chats");
var _custom_oauth_providers = require("./custom_oauth_providers");
var _flow_state = require("./flow_state");
var _identities = require("./identities");
var _instances = require("./instances");
var _learning_goals = require("./learning_goals");
var _learning_progress = require("./learning_progress");
var _majors = require("./majors");
var _meetings = require("./meetings");
var _messages = require("./messages");
var _mfa_amr_claims = require("./mfa_amr_claims");
var _mfa_challenges = require("./mfa_challenges");
var _mfa_factors = require("./mfa_factors");
var _migrations = require("./migrations");
var _notifications = require("./notifications");
var _oauth_authorizations = require("./oauth_authorizations");
var _oauth_client_states = require("./oauth_client_states");
var _oauth_clients = require("./oauth_clients");
var _oauth_consents = require("./oauth_consents");
var _objects = require("./objects");
var _one_time_tokens = require("./one_time_tokens");
var _partner_requests = require("./partner_requests");
var _partnerships = require("./partnerships");
var _progress_tasks = require("./progress_tasks");
var _questions = require("./questions");
var _refresh_tokens = require("./refresh_tokens");
var _reviews = require("./reviews");
var _s3_multipart_uploads = require("./s3_multipart_uploads");
var _s3_multipart_uploads_parts = require("./s3_multipart_uploads_parts");
var _saml_providers = require("./saml_providers");
var _saml_relay_states = require("./saml_relay_states");
var _schema_migrations = require("./schema_migrations");
var _secrets = require("./secrets");
var _sessions = require("./sessions");
var _skill_history = require("./skill_history");
var _skills = require("./skills");
var _sso_domains = require("./sso_domains");
var _sso_providers = require("./sso_providers");
var _subscription = require("./subscription");
var _universities = require("./universities");
var _user_badges = require("./user_badges");
var _user_skills = require("./user_skills");
var _users = require("./users");
var _vector_indexes = require("./vector_indexes");
var _webauthn_challenges = require("./webauthn_challenges");
var _webauthn_credentials = require("./webauthn_credentials");

function initModels(sequelize) {
  var assessment_results = _assessment_results(sequelize, DataTypes);
  var audit_log_entries = _audit_log_entries(sequelize, DataTypes);
  var availability = _availability(sequelize, DataTypes);
  var badges = _badges(sequelize, DataTypes);
  var buckets = _buckets(sequelize, DataTypes);
  var buckets_analytics = _buckets_analytics(sequelize, DataTypes);
  var buckets_vectors = _buckets_vectors(sequelize, DataTypes);
  var career_milestones = _career_milestones(sequelize, DataTypes);
  var career_path_skills = _career_path_skills(sequelize, DataTypes);
  var career_paths = _career_paths(sequelize, DataTypes);
  var categories = _categories(sequelize, DataTypes);
  var chats = _chats(sequelize, DataTypes);
  var custom_oauth_providers = _custom_oauth_providers(sequelize, DataTypes);
  var flow_state = _flow_state(sequelize, DataTypes);
  var identities = _identities(sequelize, DataTypes);
  var instances = _instances(sequelize, DataTypes);
  var learning_goals = _learning_goals(sequelize, DataTypes);
  var learning_progress = _learning_progress(sequelize, DataTypes);
  var majors = _majors(sequelize, DataTypes);
  var meetings = _meetings(sequelize, DataTypes);
  var messages = _messages(sequelize, DataTypes);
  var mfa_amr_claims = _mfa_amr_claims(sequelize, DataTypes);
  var mfa_challenges = _mfa_challenges(sequelize, DataTypes);
  var mfa_factors = _mfa_factors(sequelize, DataTypes);
  var migrations = _migrations(sequelize, DataTypes);
  var notifications = _notifications(sequelize, DataTypes);
  var oauth_authorizations = _oauth_authorizations(sequelize, DataTypes);
  var oauth_client_states = _oauth_client_states(sequelize, DataTypes);
  var oauth_clients = _oauth_clients(sequelize, DataTypes);
  var oauth_consents = _oauth_consents(sequelize, DataTypes);
  var objects = _objects(sequelize, DataTypes);
  var one_time_tokens = _one_time_tokens(sequelize, DataTypes);
  var partner_requests = _partner_requests(sequelize, DataTypes);
  var partnerships = _partnerships(sequelize, DataTypes);
  var progress_tasks = _progress_tasks(sequelize, DataTypes);
  var questions = _questions(sequelize, DataTypes);
  var refresh_tokens = _refresh_tokens(sequelize, DataTypes);
  var reviews = _reviews(sequelize, DataTypes);
  var s3_multipart_uploads = _s3_multipart_uploads(sequelize, DataTypes);
  var s3_multipart_uploads_parts = _s3_multipart_uploads_parts(sequelize, DataTypes);
  var saml_providers = _saml_providers(sequelize, DataTypes);
  var saml_relay_states = _saml_relay_states(sequelize, DataTypes);
  var schema_migrations = _schema_migrations(sequelize, DataTypes);
  var schema_migrations = _schema_migrations(sequelize, DataTypes);
  var secrets = _secrets(sequelize, DataTypes);
  var sessions = _sessions(sequelize, DataTypes);
  var skill_history = _skill_history(sequelize, DataTypes);
  var skills = _skills(sequelize, DataTypes);
  var sso_domains = _sso_domains(sequelize, DataTypes);
  var sso_providers = _sso_providers(sequelize, DataTypes);
  var subscription = _subscription(sequelize, DataTypes);
  var universities = _universities(sequelize, DataTypes);
  var user_badges = _user_badges(sequelize, DataTypes);
  var user_skills = _user_skills(sequelize, DataTypes);
  var users = _users(sequelize, DataTypes);
  var vector_indexes = _vector_indexes(sequelize, DataTypes);
  var webauthn_challenges = _webauthn_challenges(sequelize, DataTypes);
  var webauthn_credentials = _webauthn_credentials(sequelize, DataTypes);

  user_badges.belongsTo(badges, { as: "badge", foreignKey: "badge_id"});
  badges.hasMany(user_badges, { as: "user_badges", foreignKey: "badge_id"});
  career_path_skills.belongsTo(career_milestones, { as: "milestone", foreignKey: "milestone_id"});
  career_milestones.hasMany(career_path_skills, { as: "career_path_skills", foreignKey: "milestone_id"});
  career_milestones.belongsTo(career_paths, { as: "career_path", foreignKey: "career_path_id"});
  career_paths.hasMany(career_milestones, { as: "career_milestones", foreignKey: "career_path_id"});
  skills.belongsTo(categories, { as: "category", foreignKey: "category_id"});
  categories.hasMany(skills, { as: "skills", foreignKey: "category_id"});
  users.belongsTo(majors, { as: "major", foreignKey: "major_id"});
  majors.hasMany(users, { as: "users", foreignKey: "major_id"});
  partnerships.belongsTo(partner_requests, { as: "request", foreignKey: "request_id"});
  partner_requests.hasOne(partnerships, { as: "partnership", foreignKey: "request_id"});
  chats.belongsTo(partnerships, { as: "partnership", foreignKey: "partnership_id"});
  partnerships.hasMany(chats, { as: "chats", foreignKey: "partnership_id"});
  meetings.belongsTo(partnerships, { as: "partnership", foreignKey: "partnership_id"});
  partnerships.hasMany(meetings, { as: "meetings", foreignKey: "partnership_id"});
  progress_tasks.belongsTo(partnerships, { as: "partnership", foreignKey: "partnership_id"});
  partnerships.hasMany(progress_tasks, { as: "progress_tasks", foreignKey: "partnership_id"});
  reviews.belongsTo(partnerships, { as: "partnership", foreignKey: "partnership_id"});
  partnerships.hasMany(reviews, { as: "reviews", foreignKey: "partnership_id"});
  assessment_results.belongsTo(skills, { as: "skill", foreignKey: "skill_id"});
  skills.hasMany(assessment_results, { as: "assessment_results", foreignKey: "skill_id"});
  career_path_skills.belongsTo(skills, { as: "skill", foreignKey: "skill_id"});
  skills.hasMany(career_path_skills, { as: "career_path_skills", foreignKey: "skill_id"});
  learning_goals.belongsTo(skills, { as: "skill", foreignKey: "skill_id"});
  skills.hasMany(learning_goals, { as: "learning_goals", foreignKey: "skill_id"});
  learning_progress.belongsTo(skills, { as: "skill", foreignKey: "skill_id"});
  skills.hasMany(learning_progress, { as: "learning_progresses", foreignKey: "skill_id"});
  questions.belongsTo(skills, { as: "skill", foreignKey: "skill_id"});
  skills.hasMany(questions, { as: "questions", foreignKey: "skill_id"});
  skill_history.belongsTo(skills, { as: "skill", foreignKey: "skill_id"});
  skills.hasMany(skill_history, { as: "skill_histories", foreignKey: "skill_id"});
  user_skills.belongsTo(skills, { as: "skill", foreignKey: "skill_id"});
  skills.hasMany(user_skills, { as: "user_skills", foreignKey: "skill_id"});
  users.belongsTo(universities, { as: "university", foreignKey: "university_id"});
  universities.hasMany(users, { as: "users", foreignKey: "university_id"});
  assessment_results.belongsTo(users, { as: "user", foreignKey: "user_id"});
  users.hasMany(assessment_results, { as: "assessment_results", foreignKey: "user_id"});
  availability.belongsTo(users, { as: "user", foreignKey: "user_id"});
  users.hasMany(availability, { as: "availabilities", foreignKey: "user_id"});
  chats.belongsTo(users, { as: "sender", foreignKey: "sender_id"});
  users.hasMany(chats, { as: "chats", foreignKey: "sender_id"});
  learning_goals.belongsTo(users, { as: "user", foreignKey: "user_id"});
  users.hasMany(learning_goals, { as: "learning_goals", foreignKey: "user_id"});
  learning_progress.belongsTo(users, { as: "user", foreignKey: "user_id"});
  users.hasMany(learning_progress, { as: "learning_progresses", foreignKey: "user_id"});
  notifications.belongsTo(users, { as: "user", foreignKey: "user_id"});
  users.hasMany(notifications, { as: "notifications", foreignKey: "user_id"});
  partner_requests.belongsTo(users, { as: "receiver", foreignKey: "receiver_id"});
  users.hasMany(partner_requests, { as: "partner_requests", foreignKey: "receiver_id"});
  partner_requests.belongsTo(users, { as: "sender", foreignKey: "sender_id"});
  users.hasMany(partner_requests, { as: "sender_partner_requests", foreignKey: "sender_id"});
  partnerships.belongsTo(users, { as: "user_one_user", foreignKey: "user_one"});
  users.hasMany(partnerships, { as: "partnerships", foreignKey: "user_one"});
  partnerships.belongsTo(users, { as: "user_two_user", foreignKey: "user_two"});
  users.hasMany(partnerships, { as: "user_two_partnerships", foreignKey: "user_two"});
  reviews.belongsTo(users, { as: "reviewer", foreignKey: "reviewer_id"});
  users.hasMany(reviews, { as: "reviews", foreignKey: "reviewer_id"});
  skill_history.belongsTo(users, { as: "user", foreignKey: "user_id"});
  users.hasMany(skill_history, { as: "skill_histories", foreignKey: "user_id"});
  user_badges.belongsTo(users, { as: "user", foreignKey: "user_id"});
  users.hasMany(user_badges, { as: "user_badges", foreignKey: "user_id"});
  user_skills.belongsTo(users, { as: "user", foreignKey: "user_id"});
  users.hasMany(user_skills, { as: "user_skills", foreignKey: "user_id"});

  return {
    assessment_results,
    audit_log_entries,
    availability,
    badges,
    buckets,
    buckets_analytics,
    buckets_vectors,
    career_milestones,
    career_path_skills,
    career_paths,
    categories,
    chats,
    custom_oauth_providers,
    flow_state,
    identities,
    instances,
    learning_goals,
    learning_progress,
    majors,
    meetings,
    messages,
    mfa_amr_claims,
    mfa_challenges,
    mfa_factors,
    migrations,
    notifications,
    oauth_authorizations,
    oauth_client_states,
    oauth_clients,
    oauth_consents,
    objects,
    one_time_tokens,
    partner_requests,
    partnerships,
    progress_tasks,
    questions,
    refresh_tokens,
    reviews,
    s3_multipart_uploads,
    s3_multipart_uploads_parts,
    saml_providers,
    saml_relay_states,
    schema_migrations,
    schema_migrations,
    secrets,
    sessions,
    skill_history,
    skills,
    sso_domains,
    sso_providers,
    subscription,
    universities,
    user_badges,
    user_skills,
    users,
    users,
    vector_indexes,
    webauthn_challenges,
    webauthn_credentials,
  };
}
module.exports = initModels;
module.exports.initModels = initModels;
module.exports.default = initModels;
